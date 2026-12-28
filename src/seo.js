const origin = 'https://cadd9.cn';
const brand = 'Cadd9音乐艺术中心';
const pages = {
  '/': ['首页','Cadd9音乐艺术中心｜音乐留学机构 · 伯克利音乐学院申请与作品集辅导','Cadd9音乐艺术中心在北京、上海、深圳提供音乐留学辅导，涵盖伯克利音乐学院本硕申请、试音面试、音乐作品集与英美综合大学音乐专业申请。'],
  '/about':['关于我们','关于 Cadd9音乐艺术中心｜音乐留学团队与教育理念','了解 Cadd9 音乐留学团队的背景与教学理念，认识伯克利音乐学院毕业生参与创立的音乐教育团队。'],
  '/advantages':['我们的优势','音乐留学辅导与教学特色｜Cadd9音乐艺术中心','了解 Cadd9 如何将声乐、器乐主项训练与音乐创作、作品集和海外院校申请准备结合起来。'],
  '/features':['课程特色','伯克利音乐学院备考与音乐作品集课程｜Cadd9音乐艺术中心','了解主项演奏与演唱、即兴、视唱练耳、英文面试、词曲创作和音乐制作等课程，按目标专业安排音乐留学准备。'],
  '/cases':['录取案例','音乐留学录取案例与作品展示｜Cadd9音乐艺术中心','查看 Cadd9 音乐留学申请案例与学生作品，了解伯克利音乐学院等海外音乐院校的不同申请方向。'],
  '/partners':['合作伙伴','教育与音乐行业合作伙伴｜Cadd9音乐艺术中心','了解 Cadd9 音乐艺术中心的教育及商业合作伙伴，浏览音乐教育和行业合作信息。'],
  '/news':['新闻','伯克利试音面试、音乐留学资讯与创作营｜Cadd9音乐艺术中心','浏览 Cadd9 音乐留学新闻、伯克利音乐学院面试经验、综合大学作品集申请、音乐制作与创作营活动。'],
  '/contact':['联系我们','北京、上海、深圳校区与音乐留学咨询｜Cadd9音乐艺术中心','查询 Cadd9 北京、上海、深圳校区及联系方式，咨询音乐留学申请、伯克利试音、英文面试及作品集课程。']
};
function seo(path) {
  const [label,title,description] = pages[path];
  const url = origin + path;
  const org = origin+'/#organization';
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'EducationalOrganization','@id':org,name:brand,url:origin+'/',alternateName:'Cadd9',
      areaServed:['北京','上海','深圳'].map(name=>({'@type':'City',name})),
      sameAs:['https://space.bilibili.com/1350765839/','https://www.xiaohongshu.com/user/profile/608575b5000000000100283b','https://www.youtube.com/channel/UCt53yPKPOuHii42ZW0jd3nA']},
    {'@type':'WebSite','@id':origin+'/#site',name:brand,url:origin+'/',publisher:{'@id':org},inLanguage:'zh-CN'},
    {'@type':({'/about':'AboutPage','/contact':'ContactPage','/news':'CollectionPage','/cases':'CollectionPage'})[path]||'WebPage','@id':url+'#page',name:title,url,description,inLanguage:'zh-CN',isPartOf:{'@id':origin+'/#site'},publisher:{'@id':org}}
  ]};
  if(path==='/') {
    schema['@graph'][2].relatedLink = [origin+'/guide/music-study-abroad.html', origin+'/guide/'];
  }
  if(path==='/news') {
    schema['@graph'][2].relatedLink = [origin+'/guide/articles.html', origin+'/guide/'];
  }
  const og = {'og:type':'website','og:title':title,'og:description':description,'og:url':url,'og:site_name':brand,'og:locale':'zh_CN'};
  return {label,title,description,url,og,ld:JSON.stringify(schema).replace(/</g,'\\u003c')};
}
module.exports = {origin,pages,seo};
