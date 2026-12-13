(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.WeldLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function heatInput(voltageRaw,currentRaw,speedRaw){
  const V=positive(voltageRaw,'الجهد (V)'),I=positive(currentRaw,'التيار (A)'),v=positive(speedRaw,'سرعة اللحام (mm/s)');
  const perMm=V*I/(1000*v);
  return {voltage:V,current:I,speed:v,perMm,kJperMm:perMm,watts:V*I};
}
function speedFor(voltageRaw,currentRaw,heatRaw,lengthRaw){
  const V=positive(voltageRaw,'الجهد (V)'),I=positive(currentRaw,'التيار (A)'),H=positive(heatRaw,'المدخلات الحرارية (kJ/mm)'),L=positive(lengthRaw,'طول خط اللحام (mm)');
  const v=V*I/(1000*H);
  const seconds=L/v;
  return {speed:v,seconds,minutes:seconds/60,length:L,heat:H};
}
function filler(areaRaw,lengthRaw,densityRaw){
  const A=positive(areaRaw,'مساحة مقطع اللحام (mm²)'),L=positive(lengthRaw,'طول خط اللحام (m)'),d=positive(densityRaw,'كثافة المعدن (g/cm³)');
  const volume=A*1e-6*L;
  const mass=volume*d*1000;
  return {volume,mass,massPerMetre:A*1e-6*d*1000,grams:mass*1000};
}
return {heatInput,speedFor,filler,fmt};
}));