const pages={home:'Home',pi:'PI',research:'Research',people:'People',publications:'Publications',projects:'Projects',facilities:'Facilities',gallery:'Gallery',collaborations:'Collaborations',news:'News',join:'Join Us',contact:'Contact'};
const topics=[['Wetting & interfacial physics','Understanding contact lines, surface forces and liquid interactions with engineered substrates.'],['Liquid marble dynamics','Investigating particle-coated droplets on solid and liquid surfaces.'],['Droplet levitation & evaporation','Exploring the dynamics of microdroplets, phase change and transport near heated interfaces.'],['Functional soft materials','Studying elastomeric surfaces, porous coatings and liquid-infused interfaces.']];
const tile=(t,d)=>`<article class="tile"><h3>${t}</h3><p>${d}</p></article>`;
const grid=a=>`<div class="grid">${a.map(x=>tile(...x)).join('')}</div>`;
const section=(t,c)=>`<section class="section"><h2>${t}</h2>${c}</section>`;
const head=(t,d)=>`<section class="pagehead"><div class="eyebrow" style="color:#53d9df">Soft Matter Physics Laboratory</div><h1>${t}</h1><p>${d}</p></section>`;
const visual=`<figure class="herofigure"><img src="assets/marble.webp" alt="Golden particle-coated droplet shown in the laboratory recruitment poster"><figcaption>Liquid marble · image from SMPL recruitment poster</figcaption></figure>`;
const profile=`<div class="profile"><img src="assets/pi.webp" alt="Principal investigator portrait"><div><div class="eyebrow">Principal investigator</div><h2>Dr. Pritam Kumar Roy</h2><p>Assistant Professor · Department of Physics · Central University of Rajasthan</p><a href="#pi">Academic profile →</a></div></div>`;
const opportunity=`<article class="opportunity"><div><div class="eyebrow">Upcoming opportunity · ANRF</div><h2>Junior Research Fellow</h2><p>Three-year research project on liquid marble dynamics. MSc Physics and qualified NET or valid GATE score, subject to the formal recruitment notice.</p><a class="btn" href="#join">View recruitment poster</a></div><a href="#join"><img src="assets/jrf.webp" alt="JRF recruitment poster"></a></article>`;
const themes=[
['Wetting and engineered interfaces','Contact lines, lubricant-infused surfaces and tunable repellency.','wetting',[26,22,25]],
['Liquid marbles','Particle-coated droplets, friction, mobility and interfacial crystallization.','marble',[0,2,6]],
['Thermal droplet dynamics','Hot-drop bouncing, evaporation, freezing and composite droplets.','thermal',[1,5,20]],
['Levitation and transport','Microdroplet levitation, thermophoresis and particle transport.','levitation',[7,8,9]],
['Soft functional materials','Mechanically tunable PDMS, porous coatings and soft lithography.','materials',[28,21,14,24]],
['Osmosis and complex interfaces','Osmotic growth, composite marbles and biological interfaces.','osmosis',[10,11,16]],
['Biointerfaces and biomedical wetting','Retinal wetting, ophthalmic drug transport and liquid–tissue interactions.','biointerfaces',[27,3,15]]];
const themeCards=(detail=false)=>`<div class="themegrid">${themes.map(([t,d,img,ids],n)=>`<article class="theme"><div><span class="theme-number">0${n+1}</span><h3>${t}</h3><p>${d}</p>${detail?`<h4>Selected publications</h4>${ids.map(i=>{const [y,title,j,doi]=publicationRecords[i];return `<p class="related"><a href="${doi?'https://doi.org/'+doi:'https://scholar.google.com/scholar?q='+encodeURIComponent(title)}">${title}</a><small>${j} · ${y}</small></p>`}).join('')}`:'<a href="#research">Explore research →</a>'}</div></article>`).join('')}</div>`;
const latestPublication="<article class=\"tile\"><div class=\"eyebrow\">Latest publication \u00b7 SMPL</div><h3>New research in the Journal of Colloid and Interface Science</h3><p>Research on composite droplet dynamics, with experimental work conducted at SMPL, CURAJ, in collaboration with Ariel University, Israel.</p><a href=\"https://www.sciencedirect.com/science/article/pii/S0021979726022988\">Read the article on ScienceDirect</a></article>";
const publicationRecords=[
  [
    "2026",
    "Static Friction of Liquid Marbles",
    "Physical Review Letters",
    "10.1103/njnj-yhc6"
  ],
  [
    "2026",
    "Condensation-induced roughness controls non-contact bouncing of hot drops",
    "Newton",
    ""
  ],
  [
    "2025",
    "Hot Liquid Marbles",
    "PNAS",
    "10.1073/pnas.2500619122"
  ],
  [
    "2023",
    "Interfacial behavior of intravitreally injected drugs in silicone-oil-filled eye models",
    "Surface Innovations",
    "10.1680/jsuin.22.01011"
  ],
  [
    "2023",
    "Liquid Marble: Review of Recent Progress in Physical Properties, Formation Techniques, and Lab-in-a-Marble Applications in Microreactors and Biosensors",
    "Nanoscale",
    "10.1039/d3nr04966c"
  ],
  [
    "2023",
    "Apple-like Shape of Freezing Paraffin Wax Droplets and Its Origin",
    "Materials",
    "10.3390/ma16165514"
  ],
  [
    "2022",
    "Interfacial crystallization in the polyhedral liquid marbles",
    "Journal of Colloid and Interface Science",
    ""
  ],
  [
    "2022",
    "Hierarchical Liquid Marbles Formed Using Floating Hydrophobic Powder and Levitating Water Droplets",
    "Journal of Colloid and Interface Science",
    "10.1016/j.jcis.2022.06.168"
  ],
  [
    "2022",
    "Levitating Clusters of Fluorinated Fumed Silica Nanoparticles Enable Manufacture of Liquid Marbles: Co-Occurrence of Interfacial, Thermal and Electrostatic Events",
    "Colloids and Surfaces A",
    "10.1016/j.colsurfa.2022.129453"
  ],
  [
    "2022",
    "Thermophoretic Levitation of Solid Particles at Atmospheric Pressure",
    "Advanced Powder Technology",
    "10.1016/j.apt.2022.103497"
  ],
  [
    "2021",
    "Oscillatory Reversible Osmotic Growth of Sessile Saline Droplets on a Floating Polydimethylsiloxane Membrane",
    "Fluids",
    "10.3390/fluids6070232"
  ],
  [
    "2021",
    "Osmotic evolution of composite liquid marbles",
    "Journal of Colloid and Interface Science",
    "10.1016/j.jcis.2021.02.055"
  ],
  [
    "2021",
    "Interfacial Crystallization within Janus Saline Marbles",
    "Journal of Physical Chemistry C",
    "10.1021/acs.jpcc.0c10562"
  ],
  [
    "2020",
    "Interfacial Crystallization within Liquid Marbles",
    "Condensed Matter",
    ""
  ],
  [
    "2020",
    "Soft lithography with liquid marbles",
    "Colloids and Surfaces A",
    "10.1016/j.colsurfa.2020.125488"
  ],
  [
    "2020",
    "Study of wetting of the animal retinas by water and organic liquids and its implications for ophthalmology",
    "Colloids and Surfaces B",
    ""
  ],
  [
    "2020",
    "Composite Liquid Marbles as a Macroscopic Model System Representing Shedding of Enveloped Viruses",
    "Journal of Physical Chemistry Letters",
    "10.1021/acs.jpclett.0c01230"
  ],
  [
    "2020",
    "Manufacture and Properties of Composite Liquid Marbles",
    "Journal of Colloid and Interface Science",
    "10.1016/j.jcis.2020.04.066"
  ],
  [
    "2020",
    "Liquid Marble-Induced Dewetting",
    "Journal of Physical Chemistry C",
    "10.1021/acs.jpcc.0c00968"
  ],
  [
    "2020",
    "Magnetic Field Induced Motion of Water Droplets and Bubbles on the Lubricant Coated Surface",
    "Colloids and Surfaces A",
    "10.1016/j.colsurfa.2020.124773"
  ],
  [
    "2020",
    "Evaporation Dynamics of Pure and Binary Mixture Drops on Dry and Lubricant Coated Slippery Surfaces",
    "Journal of Colloid and Interface Science",
    "10.1016/j.jcis.2020.02.074"
  ],
  [
    "2019",
    "Mechanically Tunable Single Component Soft Polydimethylsiloxane (PDMS) Based Robust and Sticky Superhydrophobic Surfaces",
    "Applied Physics A",
    ""
  ],
  [
    "2019",
    "Mobility of Aqueous and Binary Mixture Drops on Lubricating Fluid-Coated Slippery Surfaces",
    "Langmuir",
    ""
  ],
  [
    "2019",
    "Sink Dynamics of Aqueous Drops on Lubricating Fluid Coated Hydrophilic Surfaces",
    "Colloids and Surfaces A",
    "10.1016/j.colsurfa.2018.11.048"
  ],
  [
    "2018",
    "Tunable Superoleophobicity via Harnessing the Surface Chemistry of UV Responsive Titania Coatings",
    "RSC Advances",
    "10.1039/c8ra01458b"
  ],
  [
    "2016",
    "Slipperiness and stability of hydrophilic surfaces coated with a lubricating fluid",
    "RSC Advances",
    "10.1039/c5ra23140j"
  ],
  [
    "2016",
    "Uniting Superhydrophobic, Superoleophobic and Lubricant Infused Slippery Behavior on Copper Oxide Nano-structured Substrates",
    "Scientific Reports",
    "10.1038/srep35524"
  ],
  [
    "2024",
    "Wetting of the retinal surface by perfluorocarbon liquid: implications for retinal detachment surgery",
    "Surface Innovations",
    "10.1680/jsuin.24.00035"
  ],
  [
    "2016",
    "Mechanically Tunable Slippery Behavior on Soft Poly(dimethylsiloxane)-Based Anisotropic Wrinkles Infused with Lubricating Fluid",
    "Langmuir",
    "10.1021/acs.langmuir.6b00865"
  ]
];
const publicationList=()=>[...new Set(publicationRecords.map(r=>r[0]))].sort((a,b)=>Number(b)-Number(a)).map(y=>section(y,publicationRecords.filter(r=>r[0]===y).map(([year,title,journal,doi])=>`<article class="tile publication"><h3>${title}</h3><p>${journal} · ${year}</p><a href="${doi?"https://doi.org/"+doi:"https://scholar.google.com/scholar?q="+encodeURIComponent(title)}">${doi?"DOI":"Find article"}</a></article>`).join(""))).join("");
const content={home:()=>`<section class="home-intro"><div class="home-inner"><div class="eyebrow">Department of Physics · Central University of Rajasthan</div><h1>Soft Matter<br>Physics Laboratory<span>.</span></h1><p class="lead">Experimental research on liquids, soft materials and interfaces.</p><p>We explore the fundamental physics of wetting, droplet dynamics and functional surfaces.</p><div class="home-links"><a class="primary-link" href="#research">Explore our research →</a><a href="#publications">Publications ↗</a></div></div></section><div class="home-body"><section class="home-news"><div class="eyebrow">Latest from the lab</div><article><small>RESEARCH · 2026</small><h3>New publication in the Journal of Colloid and Interface Science</h3><p>Composite droplet dynamics · Collaboration with Ariel University, Israel.</p><a href="https://www.sciencedirect.com/science/article/pii/S0021979726022988">Read the article →</a></article><article><small>OPPORTUNITIES · ANRF</small><h3>Upcoming Junior Research Fellow position</h3><p>Controlling liquid marble dynamics on solid and liquid surfaces.</p><a href="#join">Recruitment details and poster →</a></article></section><section class="home-research"><div class="eyebrow">Research directions</div><div class="research-links">${themes.map(([t],i)=>`<a href="#research"><small>0${i+1}</small>${t}<span>↗</span></a>`).join('')}</div></section><section class="home-about"><div><div class="eyebrow">Principal investigator</div><h2>Dr. Pritam Kumar Roy</h2><p>Assistant Professor, Department of Physics</p><a href="#pi">Academic profile →</a></div><a href="#people">Meet the research group →</a></section></div>`,
pi:()=>head('Principal Investigator','Dr. Pritam Kumar Roy')+section('Academic profile',profile+'<p>Assistant Professor, Department of Physics, Central University of Rajasthan.</p><p>Experimental soft matter and interfacial physics, with research interests in wetting, droplet dynamics and functional surfaces.</p>'+grid([['2025–present','Central University of Rajasthan · Assistant Professor'],['2023–2025','The University of Tokyo · JSPS International Research Fellow'],['2019–2023','Ariel University · Postdoctoral researcher'],['2013–2019','IIT Kanpur · PhD in Physics']])) ,
research:()=>head('Research','Fundamental physics at soft and fluid interfaces.')+section('Research themes',themeCards(true)),people:()=>head('People','The researchers behind our science.')+section('Principal Investigator',profile)+section('Current MSc researchers · 2026–2027',grid([["Babita Jangir", "MSc researcher"], ["Vikram Meena", "MSc researcher"], ["Gayatri Jarotiya", "MSc researcher"]]))+section('Former MSc researchers · 2025–2026',grid([["Sarita Meena", "MSc researcher"], ["Bandita Sahu", "MSc researcher"], ["Abhishek Binwal", "MSc researcher"], ["Meenakshi Rajpurohit", "MSc researcher"], ["Raghavendra G Jainapur", "MSc researcher"]])),publications:()=>head('Publications','Peer-reviewed research and scientific contributions.')+section('Featured publication',latestPublication)+section('Research profiles','<p><a href="https://scholar.google.com/citations?user=bEiQ3UIAAAAJ&amp;hl=en">Google Scholar</a> · <a href="https://orcid.org/0000-0002-1929-8199">ORCID</a> · <a href="https://www.curaj.ac.in/node/93054">CURAJ faculty profile</a></p><p>Selected PI publications, including work before the establishment of SMPL.</p>')+publicationList(),projects:()=>head('Research projects','Funded research in experimental soft matter physics.')+section('ANRF Inclusivity Research Grant',tile('Controlling Liquid Marble Dynamics on Solid and Liquid Surfaces','Principal Investigator: Dr. Pritam Kumar Roy. Project duration: 36 months.')),facilities:()=>head('Laboratory facilities','Experimental platforms for studying interfaces.')+section('Research capabilities',grid([['Optical imaging','Droplet and interface visualization.'],['Surface treatment','Surface modification and wetting studies.'],['Planned equipment','High-speed imaging and oxygen plasma cleaning under the ANRF project.']])) ,gallery:()=>head('Gallery','Experimental science in images and motion.')+section('Experimental photographs','<div class="placeholder">Original droplet and surface microscopy images to be added.</div>')+section('High-speed videos','<div class="placeholder">Original experimental MP4 videos to be added.</div>'),collaborations:()=>head('Collaborations','International scientific exchange.')+section('Research connections',grid([['The University of Tokyo, Japan','Previous JSPS research affiliation.'],['Ariel University, Israel','Previous postdoctoral research affiliation and collaborative research.'],['IIT Kanpur, India','Doctoral research affiliation.']])) ,news:()=>head('News & achievements','Updates from the laboratory.')+section('Latest publication',latestPublication)+section('2026',tile('ANRF research grant sanctioned','November 2026 · Inclusivity Research Grant.')),join:()=>head('Join our group','Explore research opportunities in experimental soft matter physics.')+section('Upcoming JRF opportunity',`<div class="posterlayout"><a href="assets/jrf.webp"><img src="assets/jrf.webp" alt="Full ANRF JRF recruitment poster"></a><div><h3>Controlling Liquid Marble Dynamics on Solid and Liquid Surfaces</h3><p>Duration: 3 years. MSc Physics; qualified NET or valid GATE score. Formal eligibility, application procedure and deadlines will be announced by CURAJ.</p><a href="mailto:pritam.roy@curaj.ac.in">Contact the PI</a> · <a href="https://www.curaj.ac.in/">Official university website</a></div></div>`)+section('Research opportunities',grid([['PhD research','Follow official university admission announcements.'],['Project positions','Refer to official recruitment notices for eligibility and deadlines.'],['MSc projects','Research opportunities in droplet dynamics, wetting and interfaces, subject to availability.']])) ,contact:()=>head('Contact','Soft Matter Physics Laboratory')+section('Address','<p>Department of Physics<br>Central University of Rajasthan<br>Bandarsindri, Ajmer, Rajasthan, India</p><p>Email: <a href="mailto:pritam.roy@curaj.ac.in">pritam.roy@curaj.ac.in</a></p><a href="https://www.curaj.ac.in/">University website</a>')};
const nav=document.querySelector('#nav');nav.innerHTML=Object.entries(pages).map(([k,v])=>`<a href="#${k}">${v}</a>`).join('');function render(){const k=location.hash.slice(1);const page=Object.hasOwn(content,k)?k:'home';document.querySelector('#main').innerHTML=content[page]();document.title=pages[page]+' | SMPL';nav.querySelectorAll('a').forEach(a=>{const active=a.hash==='#'+page;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});nav.classList.remove('open');document.querySelector('#menu').setAttribute('aria-expanded','false');window.scrollTo(0,0)}window.addEventListener('hashchange',render);document.querySelector('#menu').onclick=()=>{const open=nav.classList.toggle('open');document.querySelector('#menu').setAttribute('aria-expanded',String(open))};render();
