"""Generate a Chinese catalog from public portfolio metadata only."""
from html import escape as esc
import re
def render_zh(catalog):
    titles={'ai':'人工智能与自动化','dev':'软件开发','infra':'基础设施与技术支持','sec':'安全与数字取证','data':'数据与业务流程'}
    pmap={p['slug']:p for p in catalog['projects']}
    if len(pmap)!=len(catalog['projects']) or set(pmap)!=set(descriptions):
        raise ValueError("Check Chinese translations against the public catalog")
    featured=['rotaponte-mobility','circularlink','pontecomex','computebridge','trustbridge']
    sequence=featured+[s for s in pmap if s not in featured]
    def card(s,i):
        p=pmap[s]
        name=esc(p['name'])
        source=p['source']
        owner = 'https://github.com/Rafaelvsmarques/'
        site = owner + 'rafaelvsmarques.github.io/tree/main/'
        if source not in (owner+s, site+'labs/'+s, site+'demos/'+s):
            raise ValueError(s)
        demo=p.get('demo')
        cta=''
        if demo:
            if not re.fullmatch(r'(?:demos|labs)/[A-Za-z0-9_-]+/',demo):
                raise ValueError(s)
            dest=demo+('?lang=zh-Hans' if s in featured else '')
            label='中文演示' if s in featured else '打开实验（葡萄牙语）'
            cta=f'<a class="action" href="{esc(dest)}" aria-label="{label} · {name}">{label} ↗</a>'
        category=p['category']
        return f'<article data-group="{category}"><div class="topic"><span>{titles[category]}</span><span>{i:02d}</span></div><h3 translate="no">{name}</h3><p>{descriptions[s]}</p><div class="links">{cta}<a href="{esc(source)}" aria-label="查看源码 · {name}">查看源码</a></div></article>'
    cards=''.join(card(s,i) for i,s in enumerate(sequence,1))
    choices=''.join(f'<option value="{k}">{v}</option>' for k,v in titles.items())
    return template.replace('@@COUNT@@',str(len(sequence))).replace('@@TOPICS@@',choices).replace('@@CARDS@@',cards)
descriptions=dict(row.split(' ',1) for row in """trilha-mg 工单何时需要人工复核？试用分流功能，查看处理成本和每一步的判断依据。
supportops-ai 对支持工单进行分类，结合知识库和服务级别协议给出处理建议。
evidence-ledger 记录数字证据，核对文件完整性，模拟证据保管和交接流程。
api-incident-lab 根据模拟故障排查 API 和系统集成问题。
docflow 演示如何处理文档、安排任务并跟踪进度。
infrawatch 监控本地服务，模拟异常告警。
restoreproof 核对备份与还原结果，检查文件是否完整。
grounded-kb 在本地知识库中检索内容，并明确标注引用来源。
webhook-reliable 模拟 Webhook 投递及常见失败情形。
soc-triage 使用模拟数据对安全告警分类，确定处理顺序。
patch-priority 按照可重复的评估规则安排安全补丁的安装顺序。
artifact-timeline 将不同来源的示例记录整理到同一时间轴上。
media-integrity 检查媒体文件的完整性。
agent-guardrails 为自动化任务设置边界，记录决策并安排人工复核。
service-analytics 使用模拟数据分析服务指标。
requirements-trace 将需求与验收标准逐项关联。
reconcile-desk 核对两组示例记录，找出不一致之处。
datajud-insights 使用模拟司法数据进行分析，无需提供真实个人信息。
signature-inspector 从技术角度检查签名和文件完整性，不作法律认定。
helpdesk-academy 通过练习学习技术支持和工单处理。
crm-signal 分析模拟的客户互动数据，跟踪跟进情况。
workflow-dag-lab 梳理工作流中的依赖关系，识别循环依赖和关键路径。
access-review-desk 按最小权限原则检查访问权限及到期时间。
slo-budget 根据请求数量估算错误预算和消耗速率。
data-quality-studio 校验 JSON 记录，识别重复项并检查数据质量。
api-contract-watch 比较 OpenAPI 规范的不同版本，标记可能影响兼容性的变更。
durable-task-queue 模拟持久任务队列的投递、重试和原子领取机制。
retrieval-eval-bench 评估检索增强生成（RAG）实验中的结果排序、精确率、召回率和引用情况。
subnet-plan 规划 IPv4 子网，计算子网掩码和地址范围。
csv-release-guard 在发布模拟工单数据前检查 CSV 文件是否符合要求。
retention-calendar 模拟数据保留期限，以及需要暂停删除的情况。
accessible-service-form 体验带有无障碍校验提示和键盘焦点管理的服务表单。
model-router-lab 根据成本、延迟、质量和隐私要求，在模拟模型中选择合适的方案。
prompt-contract-lab 检查结构化回答是否符合输出规范，引用来源是否在允许的范围内。
rag-chunk-planner 在字数限制内规划文本分块大小和重叠范围。
dependency-review-desk 检查模拟依赖清单中的固定版本和声明的许可证。
capacity-planner 估算技术支持团队的处理能力和工单积压量。
change-risk-register 审查信息技术变更、备份措施、测试和回滚计划。
web-development-labs 七个独立的前端和后端实验，配有练习说明及测试。
Javascrpit 2024 年的 JavaScript 练习，以及后来补充的服务台实验。
CRUDemPHPeMysql 在 2025 年的练习项目中加入参数化查询、数据校验和测试。
rotaponte-mobility 模拟预订旅游行程，查看人数、剩余名额和可用抵扣额如何影响应付金额。
circularlink 计算一批废弃物的回收率、剩余重量和回收材料的估算价值。
pontecomex 核对订单、运费和发票金额。在模拟流程中，相差一巴西雷亚尔也会阻止审批。
computebridge 比较多种算力方案，在预算和时限内找出成本最低的选择。
trustbridge 验证示例凭证，了解为什么签名有效但凭证已撤销时仍无法通过审核。""".splitlines())
template="""<!doctype html>
<html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rafael Marques · 应用人工智能、自动化与技术支持</title>
<meta name="description" content="查看 Rafael Marques 的项目、交互演示和源代码，了解人工智能、技术支持与数据分析在实际问题中的应用。">
<link rel="canonical" href="https://rafaelvsmarques.github.io/zh.html">
<link rel="alternate" hreflang="pt-BR" href="https://rafaelvsmarques.github.io/">
<link rel="alternate" hreflang="en" href="https://rafaelvsmarques.github.io/en.html">
<link rel="alternate" hreflang="zh-Hans" href="https://rafaelvsmarques.github.io/zh.html">
<link rel="alternate" hreflang="x-default" href="https://rafaelvsmarques.github.io/">
<link rel="stylesheet" href="zh.css"><script defer src="zh.js"></script></head>
<body><a href="#main" class="skip">跳到主要内容</a>
<header><div class="frame bar"><a href="zh.html" class="name" translate="no"><img alt="" src="assets/logo.webp" width="36" height="36">Rafael Marques</a>
<nav aria-label="语言"><a href="index.html" lang="pt-BR">Português</a><a href="en.html" lang="en">English</a><span aria-current="page">简体中文</span></nav></div></header>
<main id="main" class="frame"><section class="intro"><div><div class="small">巴西 · 贝洛奥里藏特</div><h1>应用人工智能<br>与流程自动化</h1>
<p>我是 Rafael Marques。我把技术支持、系统集成和数据分析中的问题做成可操作的演示。你可以调整输入、比较结果，再查看实现这些功能的代码。</p>
<div class="links"><a class="action" href="#projects">浏览项目 ↓</a><a href="https://github.com/Rafaelvsmarques">GitHub</a><a href="https://www.linkedin.com/in/rafaelvsmarques33/">LinkedIn</a></div></div>
<img src="assets/rafael.webp" alt="Rafael Marques" class="portrait"></section>
<section id="projects"><h2>项目目录</h2><p>前五个项目提供简体中文演示。请只使用虚构数据，模拟结果不会触发实际交易。</p>
<div class="tools" hidden><label>搜索项目<input id="query" type="search" autocomplete="off" placeholder="输入项目名或关键词"></label>
<label>按领域筛选<select id="scope"><option value="all">全部领域</option>@@TOPICS@@</select></label><button type="button" id="clear">清除筛选</button></div>
<p id="count" role="status" lang="zh-Hans" translate="no" aria-atomic="true">共 @@COUNT@@ 个项目</p>
<div class="grid">@@CARDS@@</div></section>
<section id="farol"><div class="small">独立项目 · 营销分析</div><h2>FAROL 方法</h2>
<p>从五个方面复盘营销活动：聚焦目标、吸引注意、贴合需求、保持原创、解读数据。</p>
<p>例如，广告花费为 100 巴西雷亚尔，归因收入为 300 巴西雷亚尔，广告支出回报率就是 3 倍。200 次点击带来 10 次转化，转化率为 5%。这是模拟示例，不代表实际收益。</p>
<p>数据分析教育和创业实践分别与可持续发展目标 4 和 8 相关。与目标 9 的关联取决于具体应用。本项目独立开展，未经联合国认证。</p></section>
</main><footer class="frame"><span>Rafael Marques</span><a href="#main">返回顶部 ↑</a></footer></body></html>"""
