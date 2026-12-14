<section id="publications">
<h2>Selected Publications</h2>
<div class="tools" hidden>
<div class="years" role="group" aria-label="Publication year"><button aria-pressed="true" data-year="">All</button></div>
<input type="search" aria-label="Search publications" placeholder="Search titles, authors or venues">
</div>
<p id="result" role="status"></p>
<div class="papers">
{% for paper in site.data.publications.main %}
<article>
{% if paper.image %}<a class="thumb" href="{{ paper.image }}" aria-label="View figure for {{ paper.title | escape }}"><img loading="lazy" src="{{ paper.image }}" alt=""></a>{% endif %}
<div>
<div class="venue"><b>{{ paper.conference_short }}</b> {{ paper.conference }}</div>
<h3>{% if paper.pdf %}<a href="{{ paper.pdf | escape }}">{% endif %}{{ paper.title | escape }}{% if paper.pdf %}</a>{% endif %}</h3>
<div class="authors">{{ paper.authors }}</div>
<div class="links">
{% if paper.pdf %}<a href="{{ paper.pdf | escape }}">Paper <svg class="arrow" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M4 3h9v9" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></a>{% endif %}
{% if paper.code %}<a href="{{ paper.code | escape }}">Code <svg class="arrow" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M4 3h9v9" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></a>{% endif %}
{% if paper.page %}<a href="{{ paper.page | escape }}">Project <svg class="arrow" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M4 3h9v9" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></a>{% endif %}
{% if paper.bibtex %}<a href="{{ paper.bibtex | escape }}">BibTeX <svg class="arrow" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M4 3h9v9" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></a>{% endif %}
{% if paper.notes %}<em>{{ paper.notes }}</em>{% endif %}
{{ paper.others }}
</div>
</div>
</article>
{% endfor %}
</div>
<button class="more" hidden>Show all publications</button>
</section>
