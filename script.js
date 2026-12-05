:root{--ink:#001C2C;--navy:#004368;--teal:#008DB4;--pale:#EAF3F8;--card:#F5F7F9;--line:#C7D2D9;--muted:#7A8791;--orange:#C76500;--olive:#5E7D00}*{box-sizing:border-box}body{margin:0;color:var(--ink);font:16px/1.65 Figtree,Arial;background:#fff}h1,h2,h3{font-family:Quicksand,Arial;line-height:1.13;letter-spacing:-.03em;margin:0 0 16px}h1{font-size:clamp(2.5rem,5vw,4.5rem)}h2{font-size:clamp(2rem,3.4vw,3rem)}h3{font-size:1.35rem}p{color:#455761;margin:0 0 15px}a{color:inherit;text-decoration:none}.wrap{width:min(1140px,calc(100% - 40px));margin:auto}.top{background:var(--ink);color:#d9e5ea;font-size:11px;letter-spacing:.15em;padding:7px 0}.top .wrap{display:flex;justify-content:space-between}.head{position:sticky;top:0;z-index:9;background:#fffffff2;backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}.nav{height:78px;display:flex;align-items:center;justify-content:space-between;gap:20px}.logo{display:flex;align-items:center;gap:10px;font:700 20px Quicksand;letter-spacing:.1em}.mark{width:39px;height:39px;border:2px solid var(--teal);color:var(--teal);border-radius:50%;display:grid;place-items:center}.logo small{display:block;font:700 9px Figtree;letter-spacing:.13em;color:var(--muted)}.links{display:flex;gap:18px;align-items:center;font-size:13px;font-weight:700}.links a:hover{color:var(--teal)}.btn{display:inline-block;border:1px solid var(--teal);background:var(--teal);color:white;padding:13px 20px;border-radius:30px;font-weight:700;font-size:14px}.btn:hover{background:var(--navy)}.ghost{background:transparent;color:var(--ink);border-color:var(--line)}.menu{display:none;background:white;border:1px solid var(--line);border-radius:10px;padding:8px 12px;font-size:20px}.page{display:none}.page.active{display:block}.hero,.pagehero{padding:70px 0;background:linear-gradient(120deg,#f5f9fa,#fff 60%,#edf6f9)}.heroGrid,.split{display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:center}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:.17em;color:var(--teal);font-weight:700;margin-bottom:16px}.lead{font-size:20px;max-width:700px}.actions{display:flex;gap:12px;flex-wrap:wrap;margin:25px 0}.lens{width:min(370px,75vw);aspect-ratio:1;border-radius:50%;margin:auto;background:radial-gradient(circle,#e8f4f6 0 18%,#8abac8 19% 22%,#f6fafb 23% 46%,#9bc8d4 47% 50%,#e6f1f4 51%);box-shadow:0 25px 70px #00436824;display:grid;place-items:center;color:#356170;font-size:11px;letter-spacing:.18em;text-align:center}.promise{background:var(--ink);color:white;padding:32px 0}.promise p{color:white;font:600 22px Quicksand;margin:0}.section{padding:72px 0}.soft{background:var(--card)}.pale{background:var(--pale)}.dark{background:var(--ink);color:white}.dark p{color:#d6e2e7}.center{text-align:center}.headcopy{max-width:760px;margin-bottom:32px}.grid2,.grid3,.grid4{display:grid;gap:18px}.grid2{grid-template-columns:repeat(2,1fr)}.grid3{grid-template-columns:repeat(3,1fr)}.grid4{grid-template-columns:repeat(4,1fr)}.card{background:white;border:1px solid #e1e9ed;border-radius:20px;padding:25px;box-shadow:0 8px 28px #001c2c08}.card p:last-child{margin-bottom:0}.icon{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--pale);color:var(--teal);font-size:20px}.visual{border-radius:30px;min-height:320px;background:linear-gradient(140deg,#d7eaf0,#f5f9fa 55%,#b6d6df);display:grid;place-items:center;text-align:center;color:#3b6877;font-size:11px;letter-spacing:.15em;padding:20px}.journey{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}.step{background:white;border:1px solid var(--line);border-radius:16px;padding:18px}.num{background:var(--teal);color:white;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;margin-bottom:12px}.step b{font:700 17px Quicksand;display:block}.step small{color:var(--muted)}.pill{display:inline-block;border-radius:30px;background:var(--pale);color:var(--navy);font-size:10px;font-weight:700;letter-spacing:.1em;padding:6px 10px}.quote{font:600 18px Quicksand;line-height:1.4}.by{font-size:12px;color:var(--muted);margin-top:18px}.cta{background:var(--ink);color:white;padding:60px 0}.cta .wrap{display:flex;justify-content:space-between;align-items:center;gap:25px}.cta p{color:#d1dfe5}.list{padding-left:20px;color:#455761}.list li{padding:7px 0}.foot{background:#001521;color:#d6e1e6;padding:50px 0 22px}.footgrid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:28px}.foot h3{font-size:15px;color:white}.foot a{display:block;font-size:13px;padding:4px 0;color:#c5d3d9}.footbottom{border-top:1px solid #29414d;margin-top:30px;padding-top:18px;font-size:11px;color:#94a8b1}.form{padding:25px;background:white;border:1px solid var(--line);border-radius:20px}.form label{display:block;font-size:12px;font-weight:700;margin:12px 0 5px}.form input,.form textarea,.form select{width:100%;padding:12px;border:1px solid var(--line);border-radius:9px;font:inherit}.form textarea{min-height:100px}.note{font-size:12px;color:var(--muted)}.tabs{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0}.tab{padding:9px 14px;border-radius:25px;border:1px solid var(--line);background:white;cursor:pointer}.tab.on{background:var(--ink);color:white}.resource.hide{display:none}.acc{border-top:1px solid var(--line)}.acc button{width:100%;text-align:left;padding:18px 0;border:0;border-bottom:1px solid var(--line);background:white;font:700 18px Quicksand;cursor:pointer}.acc p{display:none;padding:12px 0}.acc.open p{display:block}.search{position:absolute;right:5%;top:72px;background:white;padding:15px;border:1px solid var(--line);box-shadow:0 12px 35px #001c2c20;border-radius:14px;display:none}.search.show{display:block}.search input{padding:12px;border:1px solid var(--line);border-radius:9px;width:min(350px,75vw)}.notice{background:#fff7e9;border:1px solid #efd3a8;padding:12px;border-radius:10px;font-size:12px;color:#704a10;margin-top:18px}
@media(max-width:900px){.links{gap:10px;font-size:11px}.grid4{grid-template-columns:repeat(2,1fr)}}@media(max-width:740px){.nav{height:68px}.menu{display:block}.links{display:none;position:absolute;top:68px;left:0;right:0;background:white;padding:18px 22px;box-shadow:0 14px 25px #001c2c18;flex-direction:column;align-items:flex-start}.links.open{display:flex}.links a{font-size:15px;padding:5px}.nav>.btn{display:none}.hero,.pagehero{padding:48px 0}.heroGrid,.split,.grid2{grid-template-columns:1fr;gap:25px}.heroGrid .visual{order:-1;min-height:240px}.lens{width:240px}.section{padding:52px 0}.grid3{grid-template-columns:1fr}.journey{grid-template-columns:1fr}.step{display:grid;grid-template-columns:42px 1fr;align-items:center}.step .num{grid-row:span 2;margin:0}.cta .wrap{display:block}.cta .btn{margin-top:15px}.footgrid{grid-template-columns:1fr 1fr}.grid4{grid-template-columns:1fr 1fr}}@media(max-width:460px){.wrap{width:calc(100% - 30px)}.grid4,.footgrid{grid-template-columns:1fr}}


/* Brand-aligned service and testimonial refinements */
.card{transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease}
.card:hover{transform:translateY(-3px);border-color:#8fc9d8;box-shadow:0 14px 34px #00436814}
.testimonial-card{border-top:3px solid var(--teal);padding:25px;display:flex;flex-direction:column;gap:18px}
.testimonial-card blockquote{margin:0;color:#294451;font:500 15px/1.75 Figtree,Arial}
.testimonial-card .by{margin-top:auto;padding-top:14px;border-top:1px solid var(--line);line-height:1.65}
.testimonial-card .by strong{color:var(--ink);font-size:14px}
.live-testimonials .headcopy{max-width:800px}
@media(prefers-reduced-motion:reduce){.card{transition:none}.card:hover{transform:none}}


/* Homepage end-of-page calls to action */
.home-assessment-trigger{position:relative;overflow:hidden;padding:58px 0;background:linear-gradient(112deg,rgba(0,28,44,.96),rgba(0,67,104,.91)),radial-gradient(circle at 78% 45%,#14718d 0,transparent 38%);color:#fff}
.home-assessment-trigger:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(135deg,transparent 0 58%,rgba(255,255,255,.035) 58% 59%,transparent 59% 100%)}
.assessment-trigger-inner{position:relative;z-index:1;display:grid;grid-template-columns:1.45fr .8fr;gap:44px;align-items:center}
.assessment-trigger-copy .eyebrow{color:#62c5df}
.assessment-trigger-copy h2{color:#fff;font-size:clamp(2rem,4vw,3.2rem)}
.assessment-trigger-copy h2 span{color:#20a4c6}
.assessment-trigger-copy p{color:#e1edf1;font-size:17px;max-width:760px;margin:0}
.assessment-trigger-action{text-align:center}
.assessment-trigger-button{display:block;background:#e99a00;color:#fff;padding:17px 22px;border-radius:5px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;font-size:14px;box-shadow:0 8px 22px #0003;transition:background .2s,transform .2s}
.assessment-trigger-button:hover{background:#c98200;transform:translateY(-2px)}
.assessment-trigger-action strong{display:block;color:#fff;font:italic 700 22px Quicksand,Arial;margin-top:14px}
.home-resources-trigger{display:flex;justify-content:center;align-items:center;padding:48px 20px;background:#fff}
.resources-trigger-button{display:inline-block;min-width:182px;text-align:center;padding:17px 28px;border-radius:4px;color:#fff;background:linear-gradient(135deg,#009fbe,#004f70);font-weight:800;font-size:15px;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 8px 18px #00436820;transition:transform .2s,box-shadow .2s}
.resources-trigger-button:hover{transform:translateY(-2px);box-shadow:0 12px 24px #00436830}
@media(max-width:740px){.home-assessment-trigger{padding:44px 0}.assessment-trigger-inner{grid-template-columns:1fr;gap:28px}.assessment-trigger-copy{text-align:center}.assessment-trigger-copy p{font-size:15px}.assessment-trigger-action{max-width:360px;width:100%;margin:auto}.assessment-trigger-action strong{font-size:19px}.home-resources-trigger{padding:36px 20px}}

/* Homepage testimonial carousel and recent updates */
.testimonial-carousel{width:min(820px,100%);margin:0 auto}
.testimonial-track{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;overscroll-behavior-x:contain;padding:4px 2px 18px;scrollbar-width:none}
.testimonial-track::-webkit-scrollbar{display:none}
.testimonial-track .testimonial-card{flex:0 0 100%;min-width:0;scroll-snap-align:start;min-height:280px;box-shadow:0 12px 34px #001c2c0c}
.testimonial-controls{display:flex;align-items:center;justify-content:center;gap:18px;margin-top:8px}
.testimonial-arrow{width:38px;height:38px;border:1px solid var(--line);border-radius:50%;background:#fff;color:var(--navy);font-size:25px;line-height:1;cursor:pointer;transition:background .2s,color .2s,border-color .2s}
.testimonial-arrow:hover{background:var(--teal);border-color:var(--teal);color:#fff}
.testimonial-dots{display:flex;align-items:center;justify-content:center;gap:8px}
.testimonial-dot{width:8px;height:8px;padding:0;border:0;border-radius:50%;background:#b7c7ce;cursor:pointer}
.testimonial-dot.active{width:22px;border-radius:8px;background:var(--teal)}
.recent-updates{background:#fff}
.recent-update-card{display:flex;flex-direction:column;align-items:flex-start;min-height:270px}
.recent-update-card h3{margin-top:14px}
.recent-update-card p{flex:1}
.recent-update-card>a{color:var(--teal);font-weight:800;font-size:14px;margin-top:16px}
.recent-update-card>a:hover{color:var(--navy)}
.recent-updates-more{display:flex;justify-content:center;margin-top:30px}
@media(max-width:740px){.testimonial-track .testimonial-card{min-height:0}.recent-update-grid{grid-template-columns:1fr}.recent-update-card{min-height:0}}


/* How We Work: discovery, first-year rhythm and ownership handoff */
.how-work-details{background:var(--ink);color:#e7f0f4;padding-top:54px;padding-bottom:64px}
.how-work-details-inner{display:grid;gap:20px}
.how-work-detail-card{background:#f5f7f9;border:0;border-left:4px solid var(--teal);border-radius:0;padding:24px 26px;color:#334650;box-shadow:none}
.how-work-detail-card .eyebrow{color:#008db4;font-size:16px;letter-spacing:0;margin-bottom:8px}
.how-work-detail-card h2{font-size:clamp(20px,2.2vw,25px);color:var(--navy);margin:0 0 12px}
.how-work-detail-card p{font-size:16px;line-height:1.55;color:#334650;margin:0 0 12px}
.how-work-detail-card p:last-child{margin-bottom:0}
.how-work-detail-card .detail-callout{background:#eaf3f8;border-left:4px solid var(--teal);padding:12px 15px}
.how-work-detail-card strong{color:var(--navy)}
.detail-divider{color:var(--teal);font-weight:700;padding:0 3px}
@media(max-width:740px){.how-work-detail-card{padding:19px 17px}.how-work-detail-card p{font-size:15px}}


/* Editorial service pages: spacious, structured and easy to scan */
.service-detail{max-width:1000px}
.service-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;margin-top:28px}
.service-columns .card{padding:30px}
.service-columns .card h3,.service-work h3{margin-top:16px}
.service-length{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:22px!important;padding-top:16px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)!important}
.service-length strong{color:var(--navy);font-size:15px}
.service-work{padding:30px;margin-top:28px}
.work-chips{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}
.work-chips span{display:inline-flex;padding:9px 13px;border-radius:30px;background:var(--pale);color:var(--navy);font-size:13px;font-weight:700}
.service-overview-grid{gap:20px}
.service-overview-card{display:flex;flex-direction:column;align-items:flex-start;min-height:245px;transition:transform .25s ease,box-shadow .25s ease}
.service-overview-card h3{margin-top:18px}
.service-overview-card p{flex:1}
.service-overview-card .card-link{color:var(--teal);font-weight:800;margin-top:18px}
.service-overview-card:hover .card-link{color:var(--navy)}
.ownership-section .headcopy,.good-fit-section .headcopy{max-width:900px}
.ownership-section .headcopy p,.good-fit-section .headcopy p{font-size:17px;line-height:1.8}
.ownership-section .headcopy strong,.good-fit-section .headcopy strong{color:var(--navy)}
.results-table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:14px;background:white;box-shadow:0 10px 30px #001c2c0a}
.results-table{width:100%;border-collapse:collapse;min-width:700px;text-align:left}
.results-table th,.results-table td{padding:15px 17px;border-bottom:1px solid var(--line);vertical-align:top}
.results-table thead th{background:#36a0c2;color:white;font-size:14px}
.results-table tbody th{color:var(--navy);font-size:14px;width:22%}
.results-table tbody td{color:#455761;font-size:14px}
.results-table tbody tr:nth-child(even){background:#f4f7f8}
.results-table tbody tr:last-child th,.results-table tbody tr:last-child td{border-bottom:0}
.case-study{display:grid;grid-template-columns:1.4fr .8fr;gap:30px;align-items:start;background:white;border:1px solid var(--line);border-radius:20px;padding:30px;box-shadow:0 12px 34px #001c2c0b}
.case-study>p{font-size:17px;line-height:1.8}
.case-outcome{padding:20px;background:var(--pale);border-radius:14px}
.case-outcome h3{font-size:18px}
.case-outcome .list{margin-bottom:0}
.referral-situations .card{min-height:125px;display:flex;align-items:center;border-left:4px solid var(--teal)}
.referral-situations .card p{font-size:17px;font-weight:600;color:var(--ink);margin:0}
.referral-contact{padding:30px}
.referral-contact h3{margin-top:18px}
.referral-contact p{font-size:17px;font-weight:700}
.referral-contact a:not(.btn){color:var(--teal)}
.referral-contact .btn{margin-top:8px}
.page.active .pagehero{animation:pageEnter .55s ease both}
.page.active .section .card{animation:cardEnter .55s ease both}
.page.active .section .card:nth-child(2){animation-delay:.06s}
.page.active .section .card:nth-child(3){animation-delay:.12s}
.page.active .section .card:nth-child(4){animation-delay:.18s}
.page.active .section .card:nth-child(5){animation-delay:.24s}
@keyframes pageEnter{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes cardEnter{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:740px){
 .service-columns,.case-study{grid-template-columns:1fr}
 .service-columns .card,.service-work,.case-study{padding:22px}
 .service-overview-card{min-height:0}
 .results-table-wrap{margin-right:-5px}
 .referral-situations .card{min-height:0}
}
@media(prefers-reduced-motion:reduce){
 .page.active .pagehero,.page.active .section .card{animation:none}
 .service-overview-card{transition:none}
}


/* Homepage proof strip: three visible excerpts, all six available by swipe/rotation */
.home-proof .headcopy{margin-left:auto;margin-right:auto}
.proof-carousel{width:100%;margin:0 auto}
.proof-track{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;overscroll-behavior-x:contain;padding:5px 2px 18px;scrollbar-width:none}
.proof-track::-webkit-scrollbar{display:none}
.proof-card{flex:0 0 calc((100% - 36px)/3);min-width:0;scroll-snap-align:start;min-height:205px;display:flex;flex-direction:column;justify-content:space-between;border-top:3px solid var(--teal);padding:25px}
.proof-theme{font-size:10px;letter-spacing:.13em;font-weight:800;color:var(--teal)}
.proof-card blockquote{margin:18px 0;color:var(--ink);font:700 22px/1.35 Quicksand,Arial}
.proof-card .by{padding-top:14px;border-top:1px solid var(--line);line-height:1.6}
.proof-card .by strong{color:var(--ink);font-size:14px}
.home-service-actions{margin-top:28px}
@media(max-width:740px){.proof-card{flex-basis:100%;min-height:180px}.proof-card blockquote{font-size:20px}}
@media(prefers-reduced-motion:reduce){.proof-track{scroll-behavior:auto}}


/* Five-star client testimonial ratings */
.testimonial-stars{color:#D49A19;letter-spacing:3px;font-size:19px;line-height:1;margin:0 0 16px;font-family:Arial,sans-serif;white-space:nowrap}
.proof-stars{font-size:16px;margin:12px 0 10px;letter-spacing:2px}
.testimonial-card .quote{margin-top:0}
