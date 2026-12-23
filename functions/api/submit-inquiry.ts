interface Env {
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const DEFAULT_FROM = '墨方智能科技 <onboarding@resend.dev>';
const DEFAULT_TO = 'mofangtech@qq.com';
const MAX_FIELD_LENGTH = 5000;

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

const clean = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');

const singleLine = (value: unknown): string => clean(value).replace(/[\r\n]+/g, ' ');

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const multiline = (value: unknown): string => escapeHtml(clean(value)).replace(/\n/g, '<br/>');

const submittedAt = (): string =>
  new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' });

function buildCulturalEmail(data: Record<string, unknown>, inquiryId: string) {
  const orEmpty = (key: string) => escapeHtml(clean(data[key])) || '未填写';
  return {
    subject: `【文创定制咨询】${singleLine(data.company) || singleLine(data.name)} - ${singleLine(data.productType)}`,
    html: `
      <h2>新的文创产品定制需求</h2>
      <p><strong>提交时间：</strong>${submittedAt()}</p>
      <hr/>
      <h3>客户信息</h3>
      <p><strong>姓名：</strong>${escapeHtml(clean(data.name))}</p>
      <p><strong>企业/机构名称：</strong>${orEmpty('company')}</p>
      <p><strong>联系电话：</strong>${escapeHtml(clean(data.phone))}</p>
      <p><strong>电子邮箱：</strong>${orEmpty('email')}</p>
      <hr/>
      <h3>产品信息</h3>
      <p><strong>产品类型：</strong>${escapeHtml(clean(data.productType))}</p>
      <p><strong>定制数量：</strong>${orEmpty('quantity')}</p>
      <p><strong>预算范围：</strong>${orEmpty('budget')}</p>
      <p><strong>材质要求：</strong>${orEmpty('material')}</p>
      <p><strong>交付时间：</strong>${orEmpty('deadline')}</p>
      <hr/>
      <h3>设计需求</h3>
      <p>${multiline(data.description)}</p>
      <hr/>
      <p style="color: #666; font-size: 12px;">咨询ID: ${inquiryId}</p>
    `,
  };
}

function buildIndustrialEmail(data: Record<string, unknown>, inquiryId: string) {
  const orEmpty = (key: string) => escapeHtml(clean(data[key])) || '未填写';
  return {
    subject: `【工业设计咨询】${singleLine(data.company)} - ${singleLine(data.name)}`,
    html: `
      <h2>新的工业设计咨询需求</h2>
      <p><strong>提交时间：</strong>${submittedAt()}</p>
      <hr/>
      <h3>客户信息</h3>
      <p><strong>姓名：</strong>${escapeHtml(clean(data.name))}</p>
      <p><strong>企业名称：</strong>${escapeHtml(clean(data.company))}</p>
      <p><strong>所属行业：</strong>${orEmpty('industry')}</p>
      <p><strong>联系电话：</strong>${escapeHtml(clean(data.phone))}</p>
      <p><strong>电子邮箱：</strong>${orEmpty('email')}</p>
      <hr/>
      <h3>项目信息</h3>
      <p><strong>产品类型：</strong>${escapeHtml(clean(data.productType))}</p>
      <p><strong>项目阶段：</strong>${orEmpty('projectStage')}</p>
      <p><strong>项目周期：</strong>${orEmpty('timeline')}</p>
      <p><strong>预算范围：</strong>${orEmpty('budget')}</p>
      <hr/>
      <h3>需求详情</h3>
      <p>${multiline(data.requirements)}</p>
      <hr/>
      <p style="color: #666; font-size: 12px;">咨询ID: ${inquiryId}</p>
    `,
  };
}

const builders: Record<
  string,
  (data: Record<string, unknown>, inquiryId: string) => { subject: string; html: string }
> = {
  cultural: buildCulturalEmail,
  industrial: buildIndustrialEmail,
};

const requiredFields: Record<string, string[]> = {
  cultural: ['name', 'phone', 'productType', 'description'],
  industrial: ['name', 'company', 'phone', 'productType', 'requirements'],
};

export const onRequestPost = async ({ request, env }: PagesContext): Promise<Response> => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: '请求格式错误' }, 400);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return json({ error: '请求格式错误' }, 400);
  }
  const data = body as Record<string, unknown>;

  const type = clean(data.type);
  const build = builders[type];
  if (!build) {
    return json({ error: '无效的咨询类型' }, 400);
  }

  const missing = requiredFields[type].filter((field) => !clean(data[field]));
  if (missing.length > 0) {
    return json({ error: '缺少必填字段' }, 400);
  }

  for (const value of Object.values(data)) {
    if (typeof value === 'string' && value.length > MAX_FIELD_LENGTH) {
      return json({ error: '提交内容过长，请精简后重试' }, 400);
    }
  }

  const resendApiKey = env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.error('RESEND_API_KEY is not configured');
    return json({ error: '邮件服务暂不可用，请直接通过电话或邮箱联系我们' }, 500);
  }

  const inquiryId = `${type}_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
  const { subject, html } = build(data, inquiryId);

  let resendResponse: Response;
  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: env.INQUIRY_FROM_EMAIL || DEFAULT_FROM,
        to: [env.INQUIRY_TO_EMAIL || DEFAULT_TO],
        subject,
        html,
      }),
    });
  } catch (error) {
    console.error('Failed to reach Resend:', error);
    return json({ error: '提交失败，请稍后重试或直接联系我们' }, 502);
  }

  if (!resendResponse.ok) {
    console.error('Resend error:', resendResponse.status, await resendResponse.text());
    return json({ error: '提交失败，请稍后重试或直接联系我们' }, 502);
  }

  return json({
    success: true,
    message:
      type === 'cultural'
        ? '提交成功！我们的设计顾问将在24小时内与您联系'
        : '提交成功！我们的工业设计顾问将在24小时内与您联系',
    inquiryId,
  });
};
