const FIELDS = [
  ['name',100,true], ['age',3,true], ['grade',100,false],
  ['email',150,true], ['phone',40,true], ['country',100,true],
  ['guardian-participation',3,true], ['sim-card-request',3,true],
  ['emergency-name',100,true], ['emergency-relationship',100,true],
  ['emergency-email',150,false], ['emergency-phone',40,true],
  ['motivation',3000,true], ['consent',3,true]
];
const result=(ok,code,status=200)=>Response.json({ok,code},{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export default {
  async fetch(request,env){
    const url=new URL(request.url);
    if(url.pathname!=='/api/application'){
      if(url.pathname.startsWith('/api/')) return result(false,'not_found',404);
      return env.ASSETS.fetch(request);
    }
    if(request.method!=='POST') return result(false,'method_not_allowed',405);
    if(request.headers.get('Origin')!==url.origin) return result(false,'origin_not_allowed',403);
    if(!request.headers.get('Content-Type')?.startsWith('application/json')) return result(false,'invalid_content_type',415);
    if(Number(request.headers.get('Content-Length')||0)>20000) return result(false,'too_large',413);
    if(!env.MISSION_FORM_SECRET||!env.MISSION_FORM_URL) return result(false,'not_configured',503);
    if(!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(env.MISSION_FORM_URL)) return result(false,'not_configured',503);
    try{
      const reader=request.body?.getReader();
      if(!reader)return result(false,'invalid_request',400);
      const decoder=new TextDecoder();
      let body='',bytes=0;
      for(;;){
        const {done,value}=await reader.read();
        if(done)break;
        bytes+=value.byteLength;
        if(bytes>20000){await reader.cancel();return result(false,'too_large',413);}
        body+=decoder.decode(value,{stream:true});
      }
      body+=decoder.decode();
      let input;
      try{input=JSON.parse(body);}catch{return result(false,'invalid_json',400);}
      if(!input||typeof input.requestId!=='string'||! /^[A-Za-z0-9_-]{16,80}$/.test(input.requestId)||!input.data||typeof input.data!=='object'||input.data['bot-field']) return result(false,'invalid_request',400);
      const data={};
      for(const [key,max,required] of FIELDS){
        const value=typeof input.data[key]==='string'?input.data[key].trim():'';
        if((required&&!value)||value.length>max)return result(false,'invalid_fields',400);
        data[key]=value;
      }
      const age=Number(data.age), email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!Number.isInteger(age)||age<1||age>120||!email.test(data.email)||(data['emergency-email']&&!email.test(data['emergency-email']))||!['yes','no'].includes(data['guardian-participation'])||!['yes','no'].includes(data['sim-card-request'])||data.consent!=='yes') return result(false,'invalid_fields',400);
      const upstream=await fetch(env.MISSION_FORM_URL,{
        method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify({secret:env.MISSION_FORM_SECRET,requestId:input.requestId,data}),
        redirect:'follow', signal:AbortSignal.timeout(25000)
      });
      if(!upstream.ok)return result(false,'storage_unavailable',502);
      let confirmation;
      try{confirmation=await upstream.json();}catch{return result(false,'storage_unavailable',502);}
      if(confirmation.ok!==true||!['saved','already_saved'].includes(confirmation.code))return result(false,'storage_unconfirmed',502);
      return result(true,'saved');
    }catch{return result(false,'storage_unavailable',502);}
  }
};
