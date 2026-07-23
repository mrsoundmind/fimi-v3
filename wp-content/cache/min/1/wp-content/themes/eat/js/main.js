jQuery(document).ready(function($){if($('.light-eat').length){$('.ht-eat.left.active').next().hover(function(){$('header .head-toggler').addClass('active')},function(){$('header .head-toggler').removeClass('active')})}
if($('.dark-eat').length){$('.ht-eat.right.active').prev().hover(function(){$('header .head-toggler').addClass('active')},function(){$('header .head-toggler').removeClass('active')})}
function updateMenuState(){if($('.dark-eat').length){return}
if(!ajaxify.is_archive.length&&!ajaxify.is_page.length){return}
let url=window.location.href,parts=url.split("/").filter(Boolean),slug=parts[parts.length-1]
slug=slug.replace(/[-\/]/g," ")
slug=slug.replace(/\b\w/g,function(char){return char.toUpperCase()})
console.log(slug)
$.each($('#menu-header-light .menu-item-has-children'),function(index,value){const menuItemsParent=$(value),menuItems=menuItemsParent.find('li a').text()
const normalizedMenuItems=menuItems.replace(/[-\/]/g," ").replace(/\s+/g," ").toLowerCase();const normalizedSlug=slug.replace(/[-\/]/g," ").replace(/\s+/g," ").toLowerCase();if(normalizedMenuItems.includes(normalizedSlug.replace(/\s/g,""))||normalizedMenuItems.includes(normalizedSlug)){menuItemsParent.addClass('openned');menuItemsParent.closest('.header-interface').addClass('submenu-openned')}})}
updateMenuState()
function wrapWord(word){var regex=new RegExp('\\b('+word+')\\b','gi');$('body *:not(.bars):not(.bar):not(.breadcrumbs *):not(header *):not(footer *)').contents().each(function(){if(this.nodeType===3){var text=this.nodeValue
if(regex.test(text)){var newHtml=text.replace(regex,'<i>$1</i>')
$(this).replaceWith(newHtml)}}})}
wrapWord('lancet')
if($(window).width()<1024&&$('.page-communities-for-action').length){$('.quote-wrap').removeClass('dark')}
if($(window).width()<1024&&$('.page-purpose').length){$('.quote-wrap').addClass('dark')}
window.shouldMouseDrag=($(window).width()<1024)?!1:!0
$('.header-interface #togglesubmit').on('click',function(e){$('#searchform').toggleClass('active');$('.header-interface').toggleClass('active')
if($(window).width()<=1023){$('.header-extra-form').toggleClass('show')
$('header').toggleClass('searchOn')}});if($('.page-about').length){$('.il-item').on('mouseenter',function(){$('.il-item').removeClass('active')
$(this).addClass('active')})}
const socialMedia=$('footer .footer-wrap .social-column > a').clone()
const socialLi=$("<li class='social-column'>").html(socialMedia)
$(socialLi).insertAfter("header ul[class$='eat_menu'] li:last-child")
$('.header-extra-form form#searchform input').attr('placeholder','Search')
const topNav={}
topNav.spacing='30px'
if($(window).width()<=1023){topNav.spacing='35px'}
$('body.post-type-archive-event').length?$('.archive-list > .card:nth-child(2)').addClass('activeCard'):$('.archive-list > .card').first().addClass('activeCard')
function activeCard(){if($('.archive-list > .card').length){$.each($('.archive-list > .card'),function(index,value){let currentCard=$(value)
ScrollTrigger.create({trigger:currentCard,start:"top center",end:"bottom center",toggleClass:{targets:currentCard,className:"activeCard"}})})}}
activeCard()
function activeTab(selector=null){if(selector.length){$.each(selector,function(index,value){let currentTab=$(value)
ScrollTrigger.create({trigger:currentTab,start:"top center",end:"bottom center",onToggle:(e)=>{const activeTab=$(e.trigger)
if(activeTab.hasClass('activeTab')){const image=activeTab.data('image')
$('.il-columns').find('.il-left').css({'background-image':`url(${image})`})}},toggleClass:{targets:currentTab,className:"activeTab"}})})}}
switch(!0){case $('.page-impact').length==1:$('.image-list .il-columns .il-right > .il-item:first-child').addClass('activeTab')
activeTab($('.image-list .il-item'))
break}
function stickyNav(){topNav.init=gsap.timeline({scrollTrigger:{trigger:".header-interface",endTrigger:".copyright",start:`top-=${topNav.spacing} top`,pin:!0,}})}
stickyNav()
$(document).on('click',function(e){const menuBtn=$('#menu-button'),logo=$('.logo.desktop'),inputform=$('.header-extra-form > form'),inputformClcked=inputform.is(e.target)||inputform.has(e.target).length,menuBtnClcked=menuBtn.is(e.target)||menuBtn.has(e.target).length,logoClcked=logo.is(e.target)||logo.has(e.target).length,menuNav=$('[id^="menu-header-"]'),headToggler=$('.head-toggler'),menuNavNotClcked=(!menuNav.is(e.target)&&!menuNav.has(e.target).length),headTogglerNotClcked=(!headToggler.is(e.target)&&!headToggler.has(e.target).length)
if(menuBtnClcked){e.preventDefault()
menuBtn.toggleClass('active')
$('.header-interface>ul').toggleClass('active')
$('header, .social-column').toggleClass('mactive')
$('html').toggleClass('block')
if($(window).width()<=1023&&!$('header').hasClass('mactive')){$('.header-extra-form').removeClass('show')
$('header').removeClass('searchOn')}
if($(window).width()<=1023){ScrollTrigger.update()}}
if(menuNavNotClcked&&headTogglerNotClcked&&!menuBtnClcked&&!inputformClcked&&!logoClcked){menuBtn.removeClass('active')
$('.header-interface > ul').removeClass('active')
$('header, .social-column').removeClass('mactive')
$('html').removeClass('block')
if($(window).width()<=1023){$('.header-extra-form').removeClass('show')
$('header').removeClass('searchOn')
ScrollTrigger.update()}}})
$('.page-get-involved .scroll-to-grid-item').on('click',function(e){const target=$($(this).attr('data-target'))
if(target.length){e.preventDefault()
$('html, body').animate({scrollTop:target.offset().top},500)}})
$(document).on('keyup',function(e){if(e.key==='Escape'){$('#searchform').removeClass('active');$('.header-interface').removeClass('active')}});$('#searchform').on('click',function(e){e.stopPropagation()});$(document).on('click',function(e){if($('#searchform').hasClass('active'))$('#searchform').removeClass('active');if($('.header-interface').hasClass('active'))$('.header-interface').removeClass('active')})
$('#searchform span.close').on('click',function(e){$('#searchform').removeClass('active');$('.header-interface').removeClass('active')});$('.header-interface a').each(function(){let title=$(this).attr('title');if(title&&title.length){$(this).append('<span>'+title+'</span>');$(this).attr('title','')}});$('.menu-item-has-children').each(function(){$(this).prepend('<svg width="12" height="16" viewBox="0 0 12 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.304612 7.29289C-0.0859123 7.68342 -0.0859123 8.31658 0.304612 8.70711L6.66857 15.0711C7.0591 15.4616 7.69226 15.4616 8.08279 15.0711C8.47331 14.6805 8.47331 14.0474 8.08279 13.6569L2.42593 8L8.08279 2.34315C8.47331 1.95262 8.47331 1.31946 8.08279 0.928932C7.69226 0.538408 7.0591 0.538408 6.66857 0.928932L0.304612 7.29289ZM1.01172 8V9H12.0039V8V7H1.01172V8Z" fill="white"/></svg>')});$('.menu-item-has-children > a').on('click',function(e){if($(this).closest('li').hasClass('openned'))return;e.preventDefault();$(this).closest('li').addClass('openned');$(this).closest('.header-interface').addClass('submenu-openned')});$('.menu-item-has-children svg').on('click',function(e){$(this).closest('li').removeClass('openned');$(this).closest('.header-interface').removeClass('submenu-openned')});$('.people-bio.owl-carousel').owlCarousel({dots:!0,nav:!1,mouseDrag:window.shouldMouseDrag,loop:!0,center:!0,items:1,});let galleryPadding,galleryMargin
switch(!0){case $('.page-get-involved').length===1:galleryPadding=50
galleryMargin=10
break;default:galleryPadding=20
galleryMargin=10
break}
$('.gallery-slider.owl-carousel').owlCarousel({dots:!0,nav:!1,margin:galleryMargin,mouseDrag:window.shouldMouseDrag,stagePadding:galleryPadding,items:1,loop:!0,});if($(window).width()>1023){$('.faq.owl-carousel').owlCarousel({dots:!1,nav:!1,loop:!0,mouseDrag:window.shouldMouseDrag,items:3,margin:21,})}
if($(window).width()<1024){let paddingVal=20;switch(!0){case $('.home').length===1:paddingVal=80
break}
$('.cards-icons .card-icons-columns').addClass('owl-carousel');$('.cards-icons .card-icons-columns').owlCarousel({dots:!0,nav:!1,loop:!1,mouseDrag:window.shouldMouseDrag,margin:10,stagePadding:paddingVal,items:1,});$('.speakers-list').addClass('owl-carousel');$('.speakers-list').owlCarousel({dots:!0,nav:!1,loop:!1,mouseDrag:window.shouldMouseDrag,margin:20,stagePadding:20,items:1,});if(!$('.page-impact').length){$('.cards-slider').owlCarousel({dots:!0,nav:!1,loop:!0,mouseDrag:window.shouldMouseDrag,margin:15,stagePadding:60,items:1,})}
$('.il-item').each(function(){let imgSrc=$(this).data('image');if(imgSrc){$(this).append('<img src="'+imgSrc+'" alt="">')}});var el=$('.il-right').find('.il-textt').detach();$('.il-right').after(el);$('.il-right').addClass('owl-carousel');let ilPadding,ilMargin
switch(!0){case $('.page-impact').length===1:ilMargin=10
ilPadding=50
break;default:ilPadding=30
ilMargin=20
break}
$('.il-right').owlCarousel({dots:!0,nav:!1,loop:!0,mouseDrag:window.shouldMouseDrag,margin:ilMargin,stagePadding:ilPadding,items:1,})}else{$(".cards-slider").owlCarousel({dots:!1,nav:!1,loop:!0,mouseDrag:window.shouldMouseDrag,autoplay:!0,autoplayTimeout:3000,autoplayHoverPause:!0,stagePadding:60,items:2,margin:22,});Cursorjs.create({innerHTML:'<i class="icon-cursor"></i><svg width="58" height="16" viewBox="0 0 58 16" fill="none" xmlns="http://www.w3.org/2000/svg">\n'+'<path d="M0.91594 7.39372C0.525416 7.78425 0.525416 8.41741 0.91594 8.80794L7.2799 15.1719C7.67043 15.5624 8.30359 15.5624 8.69411 15.1719C9.08464 14.7814 9.08464 14.1482 8.69411 13.7577L3.03726 8.10083L8.69411 2.44398C9.08464 2.05345 9.08464 1.42029 8.69411 1.02976C8.30359 0.639238 7.67043 0.639238 7.2799 1.02976L0.91594 7.39372ZM1.62305 8.10083V9.10083H2.63086V8.10083V7.10083H1.62305V8.10083Z" fill="#FF6900"/>\n'+'<path d="M57.0997 8.82722C57.4902 8.4367 57.4902 7.80353 57.0997 7.41301L50.7357 1.04905C50.3452 0.658524 49.712 0.658524 49.3215 1.04905C48.931 1.43957 48.931 2.07274 49.3215 2.46326L54.9784 8.12012L49.3215 13.777C48.931 14.1675 48.931 14.8007 49.3215 15.1912C49.712 15.5817 50.3452 15.5817 50.7357 15.1912L57.0997 8.82722ZM56.3926 8.12012L56.3926 7.12012L55.9258 7.12012L55.9258 8.12012L55.9258 9.12012L56.3926 9.12012L56.3926 8.12012Z" fill="#FF6900"/>\n'+'</svg>',hover:[{selectors:'.owl-carousel',className:'slider'},]});let wrap12=$('.page-initiatives-overview .counters-wrap.counters-grid.counters-with-text').closest('.container');if(wrap12.length){let $wrapper=$('<div class="black-custom-12"></div>');wrap12.wrap($wrapper)}}
$('.partners-item').on('mouseenter',function(){$(this).addClass('active');const imageSrc=$(this).data('image');$('.partners-image img').animate({opacity:0},100,function(){$('.partners-image img').attr('src',imageSrc);$('.partners-image img').animate({opacity:1},100)})}).on('mouseleave',function(){$(this).removeClass('active')});$('.image-hover-link').on('mouseenter',function(){let $image=$(this).closest('.content-tab-item').find('img');const imageSrc=$(this).data('image');$image.animate({opacity:0},100,function(){$image.attr('src',imageSrc);$image.animate({opacity:1},100)})})
$('.wp-block-video video').each(function(){const video=$(this)[0];const $progressBar=$('<div class="video-progress-bar"><div class="video-progress"></div></div>');const $playButton=$('<button class="video-play-button">Play</button>');const $pauseButton=$('<button class="video-pause-button">Pause</button>');$(this).after($progressBar).after($playButton).after($pauseButton);$(this).on('click',function(){if(video.paused){video.play()}else{video.pause()}});$playButton.on('click',function(e){e.stopPropagation();video.play()});$pauseButton.on('click',function(e){e.stopPropagation();video.pause()});video.addEventListener('timeupdate',function(){const percent=(video.currentTime/video.duration)*100;$progressBar.find('.video-progress').css('width',percent+'%')})});$('.content-tab-title').on('click',function(){let $wrapper=$(this).closest('.content-tabs');$wrapper.find('.content-tab-title').removeClass('active');$(this).addClass('active');let target=$(this).data('id');$wrapper.find('.content-tab-item').removeClass('active');$wrapper.find('.content-tab-item[data-id="'+target+'"]').addClass('active');if($('.page-partners').length){if(!$('.content-tab-item.active .pin-spacer').length){const partnersOffset=($('.content-tab-item.active .content-tab-text > p').outerHeight()-$('.content-tab-item.active img').outerHeight())
const endOffset=(partnersOffset<=0)?null:partnersOffset
if(endOffset!==null){const partnersTl=gsap.timeline({scrollTrigger:{trigger:".content-tab-item.active img",start:"top-=50px top",end:`top+=${endOffset}`,pin:!0,}})}}else{ScrollTrigger.refresh()}}});let page_loading=!1;let current_page=1;const $contentBlock=$('.archive-list');if($contentBlock.length){$(window).on('scroll',function(){if(current_page&&!page_loading&&$(window).scrollTop()+$(window).height()>=$contentBlock.offset().top+$contentBlock.outerHeight()){updateContent(!0)}})}
if($(window).width()>=1024){$('.filter-wrap').on('click',function(e){e.stopPropagation();$('.filter-content').hide();if($(this).hasClass('show-all')&&$(this).hasClass('active')){return}
if($(this).hasClass('show-all')){$('.filter-wrap').find('.option').remove();$('.filter-wrap').removeClass('active');$('.filter-item').removeClass('active');$(this).addClass('active');current_page=0;updateContent();return}
$(this).next().show();$(this).addClass('active');$('.filter-wrap').not(this).each(function(){if($(this).find('.option').length===0){$(this).removeClass('active')}})});$('.filter-item').on('click',function(e){$(this).toggleClass('active');if($(this).hasClass('active')&&$(this).closest('.filter-content').prev().hasClass('or-filter')){$(this).closest('.filter-content').find('.filter-item').not(this).removeClass('active')}
$('.filter-content').hide();e.stopPropagation();current_page=0;updateContent()});$('.filter-wrap').on('click','.option',function(){value=$(this).data('value');$(this).closest('.filter-wrap').next().find('.filter-item').each(function(){if($(this).data('value')===value){$(this).removeClass('active')}});$(this).remove();current_page=0;updateContent();return!1});$('.show-filter-button').on('click',function(){$('.filters').find('.desktop').removeClass('desktop');$(this).remove()})}else{$('.filter-item').on('click',function(e){$(this).toggleClass('active');if($(this).hasClass('active')&&$(this).hasClass('filter-or')){$(this).siblings().removeClass('active')}
$('.filter-content').hide();e.stopPropagation();current_page=0;updateContent()});$('.show-filter-button').on('click',function(){const self=$(this)
self.toggleClass('activeFilter')
$('.filter-wrap:nth-child(2)').removeClass('activeFilter')
if(self.hasClass('activeFilter')){self.nextAll('.sorting-box').fadeOut(0)
self.nextAll('.filtering-box').fadeIn(300)}else{self.nextAll('.filtering-box').fadeOut(0)}})
$('.filter-wrap:nth-child(2)').on('click',function(){const self=$(this)
self.toggleClass('activeFilter')
$('.show-filter-button').removeClass('activeFilter')
if(self.hasClass('activeFilter')){self.nextAll('.filtering-box').fadeOut(0)
self.nextAll('.sorting-box').fadeIn(300)}else{self.nextAll('.sorting-box').fadeOut(0)}})}
$('body').on('click',function(){$('.filter-content').hide();$('.filter-wrap').each(function(){if($(this).find('.option').length===0){$(this).removeClass('active')}})});function updateContent(scroll=!1){if($('body').hasClass('page')&&!$('body').hasClass('page-template-resources')&&!$('body').hasClass('page-communities-for-action'))return;const exclude={}
exclude.posts=[]
if($('a[data-id]').length){$.each($('a[data-id]'),function(index,val){exclude.posts.push($(val).attr('data-id'))})}
let options={};$('.filter-wrap').not('.show-all').each(function(){let filter=$(this);filter.find('.option').remove();filter.next().find('.filter-item.active').each(function(){let item=$(this);let value=item.data('value');let text=item.text().trim();let optionName=filter.data('filter')||'default';let option=$('<span class="option" data-value="'+value+'"></span>').html(text+' <svg xmlns="http://www.w3.org/2000/svg" width="8" height="9" viewBox="0 0 8 9" fill="none"><path d="M0.00558105 6.96924L2.52571 4.44911L0.209228 2.13263L1.40565 0.936205L3.72213 3.25269L6.24226 0.732559L7.52778 2.01808L5.00765 4.53821L7.33686 6.86742L6.14044 8.06384L3.81123 5.73463L1.2911 8.25476L0.00558105 6.96924Z" fill="#191919"/></svg>').data('value',value);filter.append(option);if(typeof options[optionName]!=='undefined'&&options[optionName].length){options[optionName].push(value)}else{options[optionName]=[value]}
filter.addClass('active')})});options.post_type=$('.container.filters').data('type');options.page=current_page;if(current_page===0){$('.archive-list').html('')}
page_loading=!0;$contentBlock.addClass('loading');current_page++;const taxHolder=$(".filters div[data-filter].filter-wrap").not(".or-filter")
let taxTermIds=[],hasAction=!1,metaHolder={}
if($(window).width()<1024){$.each($('.filters > div[class *= "box"] > div'),function(index,value){const self=$(this),holderKey=(self.attr('class')).replace("-wrapper","")
metaHolder[holderKey]=[]
if(self.children('div:last-child').length){$.each(self.find('.filter-item.active'),function(index,value){const $this=$(value)
switch(!0){case $this.hasClass('tag-item'):metaHolder.tag.push(Number($this.attr("data-value")))
break;case $this.hasClass('action-item'):hasAction=!0
metaHolder.tag.push(Number($this.attr("data-value")))
break;case $this.hasClass('sortby-item'):metaHolder.sort.push($this.attr("data-value"))
break;case $this.hasClass('year-item'):metaHolder.year.push(Number($this.attr("data-value")))
break}})}})
options.theme=(metaHolder.tag.length&&!hasAction)?metaHolder.tag:null
options.action=(metaHolder.tag.length&&hasAction)?metaHolder.tag:null
options.sort=(metaHolder.sort.length)?metaHolder.sort:null
options.year=(metaHolder.hasOwnProperty('year')&&metaHolder.year.length)?metaHolder.year:null}else{if(taxHolder.find('.option').length){$.each(taxHolder.find('.option'),function(index,value){let id=Number($(value).attr("data-value"))
taxTermIds.push(id)})}}
options.s=$('.filters').data('search')||'';options.is_search=ajaxify.is_search||'';options.is_scroll=scroll||'';options.is_resource_page=ajaxify.is_resource_page||'';options.exclude_posts=(exclude.posts.length)?exclude.posts:null;options.current_tax=(taxHolder.length)?taxHolder.attr("data-filter"):null
switch(!0){case $(window).width()>=1024:options.tax_term_ids=options.action
break;case $(window).width()<1024&&metaHolder.tag.length>0&&hasAction:options.tax_term_ids=metaHolder.tag
break;default:options.tax_term_ids=null
break}
$.ajax({url:ajaxify.url,type:'POST',data:{action:'filter_content',options:options},success:function(response){if(response.success&&response.data){$contentBlock.append(response.data);ScrollTrigger.refresh()
activeCard()
wrapWord('lancet')}else{if(current_page===1){$contentBlock.html('<div class="no-content">No content found</div>')}
current_page=0;console.error('Error:',response.data)}
$contentBlock.removeClass('loading');page_loading=!1},error:function(xhr,status,error){console.error('AJAX Error:',error)}})}
$('.head-toggler a').on('click',function(e){$('.head-toggler, .head-toggler a').addClass('clicked')});$('.scroll-to-grid:not(.filters) .scroll-to-grid-item').on('click',function(e){let target=$(this).data('target');if(target.startsWith('http')||target.startsWith('/')){location.href=target}else{e.preventDefault();let $target=$('#'+target);if($target.length){$('html, body').animate({scrollTop:$target.offset().top-100},500)}}});$('.partners-icons-list').each(function(){let $this=$(this);let $items=$this.find('.partners-item');let $firstIcon=$items.first().find('.partners-item-icon svg');$items.hover(function(){$top=$(this).offset().top-$this.offset().top;$firstIcon.stop().animate({top:$top+'px'},200);$items.removeClass('hov');$(this).addClass('hov')})});if($('.toc').length){let i=1;$('.toc').next().find('.bar').each(function(){$(this).prop('id','toc-'+i);$(this).addClass('toc-heading');let sectionNumber=i.toString().padStart(3,'0');$('.toc ul').append(`
				<li data-target="#toc-${i}">Section ${sectionNumber} - ${$(this).text().trim()}</li>
			`);i++});i=0;$('.toc ul li').each(function(){let li=$(this);setTimeout(function(){li.slideDown(300)},i*100)});const headings=document.querySelectorAll('.toc-heading');const tocLinks=document.querySelectorAll('.toc li');const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){const id=entry.target.id;$('.toc ul li').removeClass('active');$('.toc ul li[data-target="#'+id+'"]').addClass('active')}})},{rootMargin:'0px 0px -70% 0px',threshold:0.1});headings.forEach(heading=>observer.observe(heading));$('.toc ul li').on('click',function(){let target=$(this).data('target');if($(target).length){$('html, body').animate({scrollTop:$(target).offset().top-100},500)}})}
$('.pg-head-item').on('click',function(){if($(this).hasClass('active')){return!1}
$('.pg-head-item').removeClass('active');$(this).addClass('active');let target=$(this).find('a').data('tab');$('.pg-tab').removeClass('active');$('#pg-tab-'+target).addClass('active');if(!$('.people-bio').length){return!1}
if(!$('.pg-tab.active .pin-spacer').length){let peopleOffset=($('.pg-tab.active .people-grid-cards').outerHeight()-$('.pg-tab.active .people-bio').outerHeight())-100
let peopleTl=gsap.timeline({scrollTrigger:{trigger:".pg-tab.active .people-bio",start:"top-=50px top",end:`top+=${peopleOffset}`,pin:!0,}})}else{ScrollTrigger.refresh()}
return!1});$('.pg-card-image').on('click',function(){let $this=$(this);let $parent=$this.closest('.pg-tab-content');$parent.find('.pg-card-image').removeClass('active');$this.addClass('active');$parent.find('.speaker-data').removeClass('active');let target=$this.data('target');$parent.find('#sp-'+target).addClass('active');return!1});$('.accordion-header').on('click',function(){let $wrap=$(this).closest('.people-accordion');if($(this).closest('.accordion-item').hasClass('active')){$(this).closest('.accordion-item').removeClass('active');return!1}
$wrap.find('.accordion-item').removeClass('active');$(this).closest('.accordion-item').addClass('active')});if($(window).width()<1024){$('.cpt-latest, .stat-holder').each(function(){var $latest=$(this);var $cols=$latest.children('.col-2.col');if($cols.length){var $wrapper=$('<div class="latest-owl owl-carousel"></div>');var $col1=$latest.children('.col-1.col').first();if($col1.length){$wrapper.insertAfter($col1)}else{$latest.prepend($wrapper)}
$cols.appendTo($wrapper)}});if($('body.home').length==0){if($('.page-about').length){setTimeout(function(){$('.cpt-latest-wrap:not(.initiative) .latest-owl.owl-carousel').owlCarousel({dots:!0,nav:!1,mouseDrag:window.shouldMouseDrag,margin:10,items:1,loop:!0,})},300)}else{let latestPaddingVal=20,shouldLoop=!0
switch(!0){case $('.page-resource-hub').length===1:latestPaddingVal=80
shouldLoop=!1
break;case $('.page-impact').length===1:latestPaddingVal=0
shouldLoop=!0
break;case $('.page-partners').length===1:latestPaddingVal=0
shouldLoop=!1
break}
$('.list-59, .latest-owl.owl-carousel').owlCarousel({dots:!0,nav:!1,margin:10,stagePadding:latestPaddingVal,items:1,loop:shouldLoop,touchDrag:!0,mouseDrag:window.shouldMouseDrag})}}else{$('.latest-owl.owl-carousel').removeClass('owl-carousel')}
$('.general-tabs.row').each(function(){const $tabs=$(this);$tabs.find('.gt-body .gt-tab-b').each(function(){const key=$(this).data('tab');const $head=$tabs.find('.gt-header .gt-tab-h[data-tab="'+key+'"]');if($head.length){$(this).appendTo($head)}});$tabs.addClass('modified');$('.gt-tab-b').each(function(){if($(this).find('.chart').length>1){$(this).find('.chart').wrapAll('<div class="charts-wrap owl-carousel"></div>');$(this).find('.charts-wrap').owlCarousel({dots:!0,mouseDrag:window.shouldMouseDrag,nav:!1,margin:10,items:1,loop:!0,})}})});$('.page-knowledge .wp-block-spacer+.bar, .page-knowledge .wp-block-spacer+.bar+.posts-list').wrapAll('<div class="list-46"></div>');$(".page-knowledge .container.archive-list.posts-list").addClass('owl-carousel');$(".page-knowledge .container.archive-list.posts-list").owlCarousel({dots:!0,nav:!1,mouseDrag:window.shouldMouseDrag,margin:10,stagePadding:60,items:1,loop:!0,})}
function splitText(selector){$el=$(selector);if(!$el.length)return;$el.each(function(){element=$(this).get(0);if(!element)return;const nodes=Array.from(element.childNodes);element.innerHTML="";nodes.forEach(node=>{if(node.nodeType===Node.TEXT_NODE){const words=node.textContent.trim().split(/(\s+)/);words.forEach(word=>{if(word.trim()===""){element.appendChild(document.createTextNode(word))}else{const wordSpan=document.createElement("span");wordSpan.classList.add("word");[...word].forEach(char=>{const charSpan=document.createElement("span");charSpan.innerHTML=char;wordSpan.appendChild(charSpan)});element.appendChild(wordSpan)}})}else{const wordSpan=document.createElement("span");wordSpan.classList.add("word");const svgWrapper=document.createElement("span");svgWrapper.appendChild(node);wordSpan.appendChild(svgWrapper);element.appendChild(wordSpan)}})})}
$('.gt-tab-h').on('click',function(){let $this=$(this);let $parent=$this.closest('.general-tabs');if($this.hasClass('active')&&$(window).width()<1024){$(this).removeClass('active');$(this).find('.gt-tab-b').removeClass('active');$parent.removeClass('activeTab')
return!1}
$parent.find('.gt-tab-h').removeClass('active');$this.addClass('active');$parent.addClass('activeTab')
let target=$this.data('tab');$parent.find('.gt-tab-b').removeClass('active');$parent.find('.gt-tab-b[data-tab="'+target+'"]').addClass('active');$parent.addClass('activeTab')
return!1});gsap.registerPlugin(SplitText,ScrollTrigger);if($('#letters_appear').length||$('.letters_appear').length){$('.letters-appear').each(function(){const $this=$(this);const text=$this.html();$this.html('<span class="inner">'+text+'</span>')});console.log($('.letters-appear').find('.inner'))
const block=document.querySelector("#letters_appear .inner");const maxHeight=window.innerHeight*0.9;let fontSize=parseFloat(window.getComputedStyle(block).fontSize);let blockHeight=block.offsetHeight;while(blockHeight>maxHeight&&fontSize>10){fontSize-=1;block.style.fontSize=fontSize+"px";blockHeight=block.offsetHeight}
const split=new SplitText(".letters-appear .inner",{type:'words,chars',wordsClass:"chars"});let endPercValue='',startPercValue=''
switch(1){case($('.page-eat-lancet').length):endPercValue=85
startPercValue=60
break;default:endPercValue=40
startPercValue=30
break}
if(!$('.home').length){const tl=gsap.fromTo(split.chars,{opacity:0.5,},{opacity:1,stagger:0.1,scrollTrigger:{trigger:"#letters_appear",start:`top-=${startPercValue}% top`,end:`+=${endPercValue}%`,scrub:!0,},onUpdate:function(){$('.letters-appear .inner svg').each(function(){let opacity=$(this).prev().css('opacity');$(this).css('opacity',opacity)})}},0.1)}}
let firstLetters=$('.letters_appear_first'),firstInner=firstLetters.find('.inner')
const firstSplit=new SplitText(firstInner,{type:'words,chars',wordsClass:"chars"})
gsap.fromTo(firstSplit.chars,{opacity:0.5,},{opacity:1,stagger:0.1,scrollTrigger:{trigger:firstLetters,start:"top center",end:"bottom center",scrub:!0,},onUpdate:function(){firstInner.find('svg').each(function(){let opacity=$(this).prev().css('opacity');$(this).css('opacity',opacity)})}},0.1);let secondLetters=$('.letters_appear_second'),secondInner=secondLetters.find('.inner')
const secondSplit=new SplitText(secondInner,{type:'words,chars',wordsClass:"chars"})
gsap.fromTo(secondSplit.chars,{opacity:0.5,},{opacity:1,stagger:0.1,scrollTrigger:{trigger:secondLetters,start:"top center",end:"bottom center",scrub:!0,},onUpdate:function(){secondInner.find('svg').each(function(){let opacity=$(this).prev().css('opacity');$(this).css('opacity',opacity)})}},0.1);$(window).on('scroll',function(){topNav.init.scrollTrigger.refresh()})
if($('.people-bio').length){const peopleOffset=($('.pg-tab.active  .people-grid-cards').outerHeight()-$('.pg-tab.active .people-bio').outerHeight())-100
const peopleTl=gsap.timeline({scrollTrigger:{trigger:".pg-tab.active .people-bio",start:"top-=50px top",end:`top+=${peopleOffset}`,pin:!0,}})}
if($('.page-partners').length){const partnersOffset=($('.content-tab-item.active .content-tab-text > p').outerHeight()-$('.content-tab-item.active img').outerHeight())
const endOffset=(partnersOffset<=0)?null:partnersOffset
if(endOffset!==null){const partnersTl=gsap.timeline({scrollTrigger:{trigger:".content-tab-item.active img",start:"top-=50px top",end:`top+=${endOffset}`,pin:!0,}})}}
if(!$('.page-communities-for-action').length&&!$('.page-partners').length&&!$('.page-get-involved').length){gsap.fromTo(".cards-icons-h3",{opacity:0,x:50},{opacity:1,x:0,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".light-hero-head h1",start:"top 80%",toggleActions:"play none none none"}})}
gsap.fromTo(".light-hero-head .subtitle_link_text",{opacity:0,x:50},{opacity:1,x:0,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".light-hero-head h1",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".light-hero .subtitle p",{opacity:0},{opacity:1,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".light-hero-head h1",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".cpt-latest .col",{opacity:0},{opacity:1,stagger:0.2,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".cpt-latest",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".cards-icons-h3",{opacity:0,y:-20},{opacity:1,y:0,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".cards-icons-h3",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".card-icons-columns a",{opacity:0,y:-20},{opacity:1,y:0,stagger:0.2,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".cards-icons-h3",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".partners-icons-list .partners-item",{opacity:0,x:-50},{opacity:1,x:0,stagger:0.2,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".partners-icons-list",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".quote",{opacity:0,y:80},{opacity:1,y:0,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".quote",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".wp-block-video",{opacity:0},{opacity:1,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".wp-block-video",start:"top 80%",toggleActions:"play none none none"}});if(!$('.page-communities-for-action').length&&!$('.page-partners').length&&!$('.page-contact').length&&!$('.page-summary-report').length&&!$('.page-lancet-commissioners').length&&!$('.page-purpose').length&&!$('.page-knowledge').length&&!$('.page-people').length&&!$('.page-about').length){gsap.fromTo(".wp-block-image",{opacity:0},{opacity:1,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".wp-block-image",start:"top 80%",toggleActions:"play none none none"}})}
if($('.page-communities-for-action').length||$('.page-partners').length||$('.page-contact').length||$('.page-summary-report').length||$('.page-lancet-commissioners').length||$('.page-purpose').length||$('.page-knowledge').length||$('.page-people').length||$('.page-about').length){$('.wp-block-image').addClass('active')}
gsap.fromTo(".content-tab-header",{opacity:0},{opacity:1,stagger:0.5,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".content-tab-header",start:"top 90%",toggleActions:"play none none none"}});gsap.fromTo(".content-tab-body",{opacity:0},{opacity:1,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".content-tab-body",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".counters .counter",{opacity:0,y:100},{opacity:1,y:0,stagger:0.2,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".counters",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".сards-list .card",{opacity:0,x:100},{opacity:1,x:0,stagger:0.2,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".сards-list",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo("h3.wp-block-heading",{opacity:0,y:10},{opacity:1,y:0,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:"h3.wp-block-heading",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".light-hero-head",{opacity:0,y:50},{opacity:1,y:0,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".light-hero-head",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".scroll-to-grid-items",{opacity:0,y:50},{opacity:1,y:0,stagger:0.5,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".scroll-to-grid-items",start:"top 100%",toggleActions:"play none none none"}});gsap.fromTo(".gt-tab-b.active",{opacity:0,y:50},{opacity:1,y:0,stagger:0.5,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".gt-body",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo("body .cpt-latest-wrap",{opacity:0,y:50},{opacity:1,y:0,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".cpt-latest-wrap",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".text-image",{opacity:0,y:50},{opacity:1,y:0,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".text-image",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo("h2.wp-block-heading:not(.letters-appear)",{opacity:0},{opacity:1,duration:1,ease:"power2.out",scrollTrigger:{trigger:"h2.wp-block-heading:not(.letters-appear)",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".cards-slider-wrap",{opacity:0},{opacity:1,duration:1,ease:"power2.out",scrollTrigger:{trigger:".cards-slider-wrap",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".publication-overview",{opacity:0},{opacity:1,duration:1,ease:"power2.out",scrollTrigger:{trigger:".publication-overview",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo("h4.wp-block-heading",{opacity:0,y:50},{opacity:1,y:0,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:"h4.wp-block-heading",start:"top 80%",toggleActions:"play none none none"}});gsap.fromTo(".post-type-archive-event.posts-list .archive-list .card",{opacity:0,y:50},{opacity:1,y:0,stagger:0.2,duration:0.5,ease:"power2.out",scrollTrigger:{trigger:".post-type-archive-event.posts-list .archive-list",start:"top 80%",toggleActions:"play none none none"}});$('.il-columns .il-item:first-child').each(function(){let $this=$(this);let $parent=$this.closest('.il-columns');let i=$this.data('image');console.log($parent.find('.il-left'));$parent.find('.il-left').animate({'background-image':'url('+i+')'},200);return!1});$('.il-item').hover(function(){if($('.page-impact').length){return}
let $this=$(this);let $parent=$this.closest('.il-columns');let i=$this.data('image');$parent.find('.il-left').css({'background-image':'url('+i+')'});return!1});if($('.archive-list').length){$('.archive-list').each(function(){if($(this).closest('.posts-list').length){}else{}})}
$('.archive-list .card').hover(function(){if(!$(this).closest('.archive-list').find('.card').first().is(this)){$(this).closest('.archive-list').find('.card').first().removeClass('active')}});(()=>{let startX,startY,isDragging=!1
$('.owl-carousel').find(".owl-item a").on("touchstart",function(e){startX=e.originalEvent.touches[0].pageX
startY=e.originalEvent.touches[0].pageY
isDragging=!1})
$('.owl-carousel').find(".owl-item a").on("touchmove",function(e){var moveX=e.originalEvent.touches[0].pageX
var moveY=e.originalEvent.touches[0].pageY
if(Math.abs(moveX-startX)>10||Math.abs(moveY-startY)>10){isDragging=!0}})
$('.owl-carousel').find(".owl-item a").on("touchend",function(e){if(!isDragging){var link=$(this).attr("href")
if(link){window.location=link}}})})()})