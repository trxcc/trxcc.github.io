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
    <p>My research focuses on <strong>LLM agents</strong> and <strong>black-box optimization</strong>,
      with applications in <strong>AI for Science</strong> (geoscience and soil property analysis) and
      <strong>electronic design automation</strong>.</p>
  </div>

  <div class="pillars-grid" aria-label="Research themes">
    <button type="button" class="pillar-card" data-jump-filter="agents">
      <span class="pillar-index">01</span>
      <h3>Self-Evolving Agents</h3>
      <p>Continual adaptation and learning for LLM agents.</p>
    </button>
    <button type="button" class="pillar-card" data-jump-filter="optimization">
      <span class="pillar-index">02</span>
      <h3>Principled Optimization Methods</h3>
      <p>Black-box, meta-, and offline data-driven optimization.</p>
    </button>
    <button type="button" class="pillar-card" data-jump-filter="science">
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
      <li><time datetime="2026-11">Nov 2026</time><span>Released two new preprints on <a href="#paper-sre-deal">deployment-time agent self-evolution (SRE / DEAL)</a> and <a href="#paper-hats-metabbo">active task selection for MetaBBO (HATS)</a>.</span></li>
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
  <div class="section-header-row">
    <div>
      <p class="section-eyebrow">Research Output</p>
      <h2 id="publications-heading">Publications</h2>
    </div>
    <span class="contribution-note"><sup>*</sup> Equal contribution</span>
  </div>

  <div class="pub-toolbar" role="tablist" aria-label="Filter publications">
    <button type="button" class="filter-pill is-active" role="tab" aria-selected="true" data-filter="all">
      All <span class="pill-count">{{ site.data.publications | size }}</span>
    </button>
    <button type="button" class="filter-pill" role="tab" aria-selected="false" data-filter="selected">
      Selected <span class="pill-count">{{ selected_papers | size }}</span>
    </button>
    <button type="button" class="filter-pill" role="tab" aria-selected="false" data-filter="agents">
      Self-Evolving Agents
    </button>
    <button type="button" class="filter-pill" role="tab" aria-selected="false" data-filter="optimization">
      Optimization
    </button>
    <button type="button" class="filter-pill" role="tab" aria-selected="false" data-filter="science">
      AI4Science &amp; EDA
    </button>
  </div>

  <div class="pub-years-stack">
    {% for year in paper_years %}
    <div class="pub-year-block" data-year="{{ year.name }}">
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
  <span id="-educations" class="legacy-anchor" aria-hidden="true"></span>
  <div class="section-header-row">
    <div>
      <p class="section-eyebrow">Trajectory</p>
      <h2>Background &amp; Service</h2>
    </div>
  </div>

  <div class="bento-grid">
    <article id="education" class="bento-card" aria-labelledby="education-heading">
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
  <ul class="honors-grid">
    <li class="honor-item honor-highlight">
      <time datetime="2025-06">Jun 2025</time>
      <span>Research results reported by <a href="https://www.nsfc.gov.cn/p1/3381/2825/83716.html" target="_blank" rel="noopener noreferrer">NSFC</a>.</span>
    </li>
    <li class="honor-item honor-highlight">
      <time datetime="2024-12">Dec 2024</time>
      <span><strong>Nanjing University Top-Grade Scholarship</strong> — the university’s highest honor.</span>
    </li>
    <li class="honor-item honor-highlight">
      <time datetime="2024-09">Sep 2024</time>
      <span>National Science Foundation for Undergraduates (国家自然科学基金本科生项目).</span>
    </li>
    <li class="honor-item">
      <time datetime="2024-04">Apr 2024</time>
      <span>Merit Student of Jiangsu Province.</span>
    </li>
    <li class="honor-item">
      <time datetime="2023-11">Nov 2023</time>
      <span>Bailu Scholarship, Nanjing University.</span>
    </li>
    <li class="honor-item">
      <time datetime="2023-07">Jul 2023</time>
      <span>Pacemaker to Outstanding Students, Nanjing University.</span>
    </li>
    <li class="honor-item">
      <time datetime="2023-05">May 2023</time>
      <span>One Hundred Outstanding Youths of Qixia District, Communist Youth League of Qixia District.</span>
    </li>
    <li class="honor-item">
      <time datetime="2022-11">Nov 2022</time>
      <span>Second Prize Nationwide in the <a href="http://www.mcm.edu.cn/" target="_blank" rel="noopener noreferrer">National University Mathematical Modeling Competition</a>.</span>
    </li>
  </ul>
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
        <script type="text/javascript" id="clustrmaps" src="https://clustrmaps.com/map_v2.js?d=5yfauFD3He7e5eUfjK92_4cq7sJHjoAJIS6eoVMNLWo&amp;cl=ffffff&amp;w=a"></script>
      </div>
    </div>
  </div>
</section>

<footer class="site-footer">
  <span>&copy; Rong-Xi Tan · Nanjing University</span>
  <a href="#about-me">Back to top ↑</a>
</footer>
