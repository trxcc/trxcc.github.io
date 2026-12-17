---
layout: academic
permalink: /
title: ""
excerpt: ""
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section id="about-me" class="hero-section" aria-labelledby="overview-heading">
  <div class="section-header-row section-header-about">
    <h2 id="overview-heading">About</h2>
  </div>
  <div class="bio-prose">
    <p>I am a PhD student at the <a href="https://ai.nju.edu.cn">School of Artificial Intelligence</a>,
      <a href="https://www.nju.edu.cn/">Nanjing University</a>, advised by
      <a href="https://www.lamda.nju.edu.cn/qianc/">Prof. Chao Qian</a>. I am a member of the
      <a href="https://www.lamda.nju.edu.cn/">LAMDA Group</a>, led by
      <a href="https://cs.nju.edu.cn/zhouzh/">Prof. Zhi-Hua Zhou</a>, and am fortunate to also work closely with
      <a href="https://yafuly.github.io/yafuly/">Dr. Yafu Li</a>.</p>
    <p>My research focuses on <span class="kw kw-agents">self-evolving agents</span> and
      <span class="kw kw-opt">principled optimization methods</span>, with applications in
      <span class="kw kw-science">AI for Science</span> (geoscience and soil property analysis) and
      <span class="kw kw-science">electronic design automation</span>.</p>
  </div>

  <div class="pillars-grid" aria-label="Research themes">
    <button type="button" class="pillar-card pillar-agents" data-jump-filter="agents">
      <span class="pillar-index">01</span>
      <h3>Self-Evolving Agents</h3>
      <p>Continual adaptation and learning for LLM agents.</p>
    </button>
    <button type="button" class="pillar-card pillar-opt" data-jump-filter="optimization">
      <span class="pillar-index">02</span>
      <h3>Principled Optimization Methods</h3>
      <p>Black-box, meta-, and offline data-driven optimization.</p>
    </button>
    <button type="button" class="pillar-card pillar-science" data-jump-filter="science">
      <span class="pillar-index">03</span>
      <h3>AI for Science &amp; EDA</h3>
      <p>Geoscience, soil modeling, and electronic design automation.</p>
    </button>
  </div>

  <div id="news" class="news-card" aria-labelledby="news-heading">
    <span id="-news" class="legacy-anchor" aria-hidden="true"></span>
    <div class="news-card-header">
      <h3 id="news-heading">Recent Highlights</h3>
      <span class="news-badge">Updates</span>
    </div>
    <ul class="timeline-list">
      <li><time datetime="2026-12">Dec 2026</time><span>Three papers accepted by <strong>ICLR 2027</strong> on <a href="#paper-hats-metabbo" data-paper-jump="hats-metabbo">HATS</a>, <a href="#paper-critic-learning" data-paper-jump="critic-learning">value flattening in PPO critics</a>, and <a href="#paper-agentic-bbo-bench" data-paper-jump="agentic-bbo-bench">agentic BBO</a>.</span></li>
      <li><time datetime="2026-11">Nov 2026</time><span>Released two new preprints on <a href="#paper-sre-deal" data-paper-jump="sre-deal">deployment-time agent self-evolution (SRE / DEAL)</a> and <a href="#paper-hats-metabbo" data-paper-jump="hats-metabbo">active task selection for MetaBBO (HATS)</a>.</span></li>
      <li><time datetime="2026-09">Sep 2026</time><span>Co-first-authored AI for Science paper accepted by <a href="https://www.nature.com/articles/s43016-026-01419-9" target="_blank" rel="noopener noreferrer">Nature Food</a>.</span></li>
      <li><time datetime="2026-04">Apr 2026</time><span><a href="https://openreview.net/forum?id=ul2qlPcb5Y" target="_blank" rel="noopener noreferrer">GenRe<sup>2</sup></a> accepted by <strong>ICML 2026</strong>.</span></li>
      <li><time datetime="2025-06">Jun 2025</time><span>Our research results were <a href="https://www.nsfc.gov.cn/p1/3381/2825/83716.html" target="_blank" rel="noopener noreferrer">reported by NSFC</a>.</span></li>
      <li><time datetime="2025-01">Jan 2025</time><span><a href="https://arxiv.org/abs/2410.11502" target="_blank" rel="noopener noreferrer">Offline-RaM</a> accepted by <strong>ICLR 2025</strong>.</span></li>
    </ul>
    <details class="earlier-news">
      <summary>Earlier highlights (2024)</summary>
      <ul class="timeline-list">
        <li><time datetime="2024-12">Dec 2024</time><span>Received the Nanjing University Top-Grade Scholarship.</span></li>
        <li><time datetime="2024-09">Sep 2024</time><span>Awarded the National Science Foundation for Undergraduates.</span></li>
      </ul>
    </details>
  </div>
</section>

<section id="publications" class="pubs-section" aria-labelledby="publications-heading">
  <span id="-publications" class="legacy-anchor" aria-hidden="true"></span>
  {% assign selected_papers = site.data.publications | where: "featured", true %}
  {% assign paper_years = site.data.publications | group_by: "year" | sort: "name" | reverse %}
  {% assign agents_count = 0 %}
  {% assign opt_count = 0 %}
  {% assign sci_count = 0 %}
  {% for p in site.data.publications %}
    {% if p.topics contains "agents" %}{% assign agents_count = agents_count | plus: 1 %}{% endif %}
    {% if p.topics contains "optimization" %}{% assign opt_count = opt_count | plus: 1 %}{% endif %}
    {% if p.topics contains "science" %}{% assign sci_count = sci_count | plus: 1 %}{% endif %}
  {% endfor %}

  <div class="section-header-row">
    <div>
      <p class="section-eyebrow">Research Output</p>
      <h2 id="publications-heading">Publications</h2>
    </div>
    <span class="contribution-note"><sup>*</sup> Equal contribution</span>
  </div>

  <div class="pub-toolbar" role="tablist" aria-label="Filter publications">
    <button type="button" class="filter-pill is-active" role="tab" aria-selected="true" data-filter="selected">
      Selected <span class="pill-count">{{ selected_papers | size }}</span>
    </button>
    <button type="button" class="filter-pill" role="tab" aria-selected="false" data-filter="all">
      All <span class="pill-count">{{ site.data.publications | size }}</span>
    </button>
    <button type="button" class="filter-pill" role="tab" aria-selected="false" data-filter="agents">
      <i class="dot dot-agents"></i>Self-Evolving Agents <span class="pill-count">{{ agents_count }}</span>
    </button>
    <button type="button" class="filter-pill" role="tab" aria-selected="false" data-filter="optimization">
      <i class="dot dot-opt"></i>Optimization <span class="pill-count">{{ opt_count }}</span>
    </button>
    <button type="button" class="filter-pill" role="tab" aria-selected="false" data-filter="science">
      <i class="dot dot-science"></i>AI4Science &amp; EDA <span class="pill-count">{{ sci_count }}</span>
    </button>
  </div>

  <div class="pub-years-stack">
    {% for year in paper_years %}
    {% assign featured_in_year = year.items | where: "featured", true %}
    <div class="pub-year-block" data-year="{{ year.name }}"{% if featured_in_year.size == 0 %} hidden{% endif %}>
      <div class="year-divider">
        <h3 class="year-heading">{{ year.name }}</h3>
        <span class="year-rule" aria-hidden="true"></span>
      </div>
      <ol class="pub-list pub-list-cards">
        {% for paper in year.items %}
          {% include academic-publication.html paper=paper %}
        {% endfor %}
      </ol>
    </div>
    {% endfor %}
  </div>
</section>

<section id="background" class="bento-section" aria-label="Background, service, and invited talks">
  <div class="section-header-row">
    <div>
      <p class="section-eyebrow">Trajectory</p>
      <h2>Background &amp; Service</h2>
    </div>
  </div>

  <div class="bento-grid">
    <article id="education" class="bento-card" aria-labelledby="education-heading">
      <span id="-educations" class="legacy-anchor" aria-hidden="true"></span>
      <h3 id="education-heading" class="card-heading">Education</h3>
      <ol class="edu-timeline">
        <li>
          <span class="edu-date">2025.09 – Present</span>
          <strong class="edu-inst">Nanjing University</strong>
          <span class="edu-detail">PhD Student, School of Artificial Intelligence (LAMDA Group)</span>
        </li>
        <li>
          <span class="edu-date">2021.09 – 2025.06</span>
          <strong class="edu-inst">Nanjing University</strong>
          <span class="edu-detail">B.S., School of Artificial Intelligence</span>
        </li>
        <li>
          <span class="edu-date">2018.09 – 2021.06</span>
          <strong class="edu-inst">Xinhui No. 1 Middle School</strong>
          <span class="edu-detail">Jiangmen, Guangdong</span>
        </li>
      </ol>
    </article>

    <div class="bento-stack">
      <article id="service" class="bento-card" aria-labelledby="service-heading">
        <h3 id="service-heading" class="card-heading">Academic Service</h3>
        <div class="service-group">
          <h4>Journal Reviewer</h4>
          <ul class="service-list">
            <li>Transactions on Machine Learning Research</li>
            <li>IEEE Transactions on Evolutionary Computation</li>
          </ul>
        </div>
        <div class="service-group">
          <h4>Conference Reviewer</h4>
          <ul class="service-list service-confs">
            <li><strong>ICLR</strong> <span>2025, 2026, 2027</span></li>
            <li><strong>NeurIPS</strong> <span>2025</span></li>
            <li><strong>ICML</strong> <span>2026</span> <span class="gold-pill">Gold Reviewer</span></li>
            <li><strong>AAAI</strong> <span>2027</span></li>
          </ul>
        </div>
      </article>

      <article id="talks" class="bento-card" aria-labelledby="talks-heading">
        <h3 id="talks-heading" class="card-heading">Invited Talks</h3>
        <div class="talk-item">
          <time datetime="2025-09">Sep 2025</time>
          <div>
            <p class="talk-title">Towards Universal Offline Black-Box Optimization via Learning Language Model Embeddings</p>
            <p class="talk-venue"><a href="https://sites.google.com/view/leadworkshop2025" target="_blank" rel="noopener noreferrer">LEAD Workshop by SCUT</a> · Virtual</p>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

<section id="honors" class="honors-section" aria-labelledby="honors-heading">
  <span id="-honors-and-awards" class="legacy-anchor" aria-hidden="true"></span>
  <div class="section-header-row">
    <div>
      <p class="section-eyebrow">Recognition</p>
      <h2 id="honors-heading">Honors &amp; Awards</h2>
    </div>
  </div>
  <ol class="honors-ledger">
    <li class="ledger-row ledger-featured">
      <time datetime="2025-06">Jun 2025</time>
      <div class="ledger-body">
        <p class="ledger-title">Research results reported by <a href="https://www.nsfc.gov.cn/p1/3381/2825/83716.html" target="_blank" rel="noopener noreferrer">NSFC</a></p>
        <p class="ledger-sub">Featured in an official research highlight by the National Natural Science Foundation of China.</p>
      </div>
    </li>
    <li class="ledger-row ledger-featured">
      <time datetime="2024-12">Dec 2024</time>
      <div class="ledger-body">
        <p class="ledger-title">Nanjing University Top-Grade Scholarship</p>
        <p class="ledger-sub">The highest student honor awarded by Nanjing University.</p>
      </div>
    </li>
    <li class="ledger-row ledger-featured">
      <time datetime="2024-09">Sep 2024</time>
      <div class="ledger-body">
        <p class="ledger-title">National Science Foundation for Undergraduates</p>
        <p class="ledger-sub">国家自然科学基金本科生项目 · Funded undergraduate research grant.</p>
      </div>
    </li>
    <li class="ledger-row">
      <time datetime="2024-04">Apr 2024</time>
      <div class="ledger-body">
        <p class="ledger-title">Merit Student of Jiangsu Province</p>
        <p class="ledger-sub">Provincial-level academic and comprehensive distinction.</p>
      </div>
    </li>
    <li class="ledger-row">
      <time datetime="2023-11">Nov 2023</time>
      <div class="ledger-body">
        <p class="ledger-title">Bailu Scholarship</p>
        <p class="ledger-sub">Nanjing University.</p>
      </div>
    </li>
    <li class="ledger-row">
      <time datetime="2023-07">Jul 2023</time>
      <div class="ledger-body">
        <p class="ledger-title">Pacemaker to Outstanding Students</p>
        <p class="ledger-sub">Nanjing University.</p>
      </div>
    </li>
    <li class="ledger-row">
      <time datetime="2023-05">May 2023</time>
      <div class="ledger-body">
        <p class="ledger-title">One Hundred Outstanding Youths of Qixia District</p>
        <p class="ledger-sub">Communist Youth League of Qixia District, Nanjing.</p>
      </div>
    </li>
    <li class="ledger-row">
      <time datetime="2022-11">Nov 2022</time>
      <div class="ledger-body">
        <p class="ledger-title">Second Prize Nationwide · <a href="http://www.mcm.edu.cn/" target="_blank" rel="noopener noreferrer">CUMCM</a></p>
        <p class="ledger-sub">National University Mathematical Modeling Competition.</p>
      </div>
    </li>
  </ol>
</section>

<section id="miscellaneous" class="beyond-section" aria-labelledby="miscellaneous-heading">
  <span id="-Miscellaneous" class="legacy-anchor" aria-hidden="true"></span>
  <div class="beyond-card">
    <div class="beyond-text">
      <p class="section-eyebrow">Personal</p>
      <h2 id="miscellaneous-heading">Beyond Research</h2>
      <p>My Chinese name is <strong>谭荣熙</strong> (Tan Rongxi), pronounced approximately as <code>/tɑːm wɪŋ ˈheɪ/</code> in Cantonese.</p>
      <p>Outside the lab, I enjoy Cantopop and am a fan of <a href="https://en.wikipedia.org/wiki/Joey_Yung" target="_blank" rel="noopener noreferrer">Joey Yung</a>—especially <a href="https://zh.wikipedia.org/wiki/%E5%BF%83%E4%B9%8B%E7%A7%91%E5%AD%B8" target="_blank" rel="noopener noreferrer">心之科學</a>. I also spend time at the gym, jogging, and playing badminton.</p>
    </div>
    <div class="visitor-map-box" aria-label="Visitor map">
      <div class="visitor-map">
        <script async type="text/javascript" id="clustrmaps" src="https://clustrmaps.com/map_v2.js?d=5yfauFD3He7e5eUfjK92_4cq7sJHjoAJIS6eoVMNLWo&amp;cl=ffffff&amp;w=a"></script>
      </div>
    </div>
  </div>
</section>

<footer class="site-footer">
  <span>&copy; Rong-Xi Tan · Nanjing University</span>
  <a href="#about-me">Back to top &uarr;</a>
</footer>
