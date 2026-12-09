import {NextResponse} from 'next/server';
import nodemailer from 'nodemailer';
import {createHash} from 'crypto';
import {SITE} from '@/lib/site';

export const runtime='nodejs';
const recent=new Map<string,number>();
const MAX_AGE=90_000;
function clean(x:unknown,n=5000){return String(x??'').trim().slice(0,n)}
const MESSAGES={
  ro:{consent:'Trebuie să accepți politica de confidențialitate.',fields:'Completează toate câmpurile și un mesaj de minimum 10 caractere.',email:'Emailul nu este valid.',unavailable:'Formularul nu este disponibil momentan. Te rugăm să ne suni direct.',failed:'Trimiterea nu a reușit. Încearcă din nou sau sună-ne.'},
  en:{consent:'You must accept the privacy policy.',fields:'Please fill in all fields and a message of at least 10 characters.',email:'The email address is not valid.',unavailable:'The form is not available right now. Please call us directly.',failed:'Sending failed. Please try again or call us.'},
  es:{consent:'Debes aceptar la política de privacidad.',fields:'Completa todos los campos y un mensaje de al menos 10 caracteres.',email:'El correo electrónico no es válido.',unavailable:'El formulario no está disponible en este momento. Por favor, llámanos directamente.',failed:'No se ha podido enviar. Inténtalo de nuevo o llámanos.'},
  it:{consent:'Devi accettare l’informativa sulla privacy.',fields:'Compila tutti i campi e un messaggio di almeno 10 caratteri.',email:'L’indirizzo email non è valido.',unavailable:'Il modulo non è disponibile al momento. Ti preghiamo di chiamarci direttamente.',failed:'Invio non riuscito. Riprova o chiamaci.'},
  ru:{consent:'Необходимо принять политику конфиденциальности.',fields:'Заполните все поля и напишите сообщение не короче 10 символов.',email:'Адрес электронной почты указан неверно.',unavailable:'Форма сейчас недоступна. Пожалуйста, позвоните нам.',failed:'Не удалось отправить. Попробуйте ещё раз или позвоните нам.'},
} as const;
type Lang=keyof typeof MESSAGES;
const LANG_NAMES:Record<Lang,string>={ro:'română',en:'engleză',es:'spaniolă',it:'italiană',ru:'rusă'};
function escapeHtml(s:string){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]??c));}
export async function POST(req:Request){
  let key='';
  let lang:Lang='ro';
  try{
    const data=await req.json();
    if(typeof data.limba==='string'&&Object.prototype.hasOwnProperty.call(MESSAGES,data.limba))lang=data.limba as Lang;
    const m=MESSAGES[lang];
    if(clean(data.website))return NextResponse.json({ok:true}); // honeypot
    if(data.consent!=='on')return NextResponse.json({error:m.consent},{status:400});
    const nume=clean(data.nume,100),prenume=clean(data.prenume,100),email=clean(data.email,200),telefon=clean(data.telefon,50),mesaj=clean(data.mesaj,5000),serviciu=clean(data.serviciu,140);
    if(!nume||!email||!telefon||mesaj.length<10)return NextResponse.json({error:m.fields},{status:400});
    if(!/^\S+@\S+\.\S+$/.test(email))return NextResponse.json({error:m.email},{status:400});
    key=createHash('sha256').update([email.toLowerCase(),telefon,mesaj].join('|')).digest('hex');
    const now=Date.now();for(const [k,t] of recent){if(now-t>MAX_AGE)recent.delete(k)}
    if(recent.has(key))return NextResponse.json({ok:true,deduplicated:true});
    recent.set(key,now);
    const host=process.env.SMTP_HOST||'smtp.mail.yahoo.com';
    const port=Number(process.env.SMTP_PORT||465);
    const user=process.env.SMTP_USER||'';
    const pass=process.env.SMTP_PASS||'';
    const to=process.env.CONTACT_TO||SITE.email;
    if(!user||!pass){recent.delete(key);return NextResponse.json({error:m.unavailable},{status:503})}
    const transporter=nodemailer.createTransport({host,port,secure:port===465,auth:{user,pass},connectionTimeout:20_000,tls:{minVersion:'TLSv1.2'}});
  
await transporter.sendMail({
  from: user,
  to: to,
  subject: lang==='ro'?'Solicitare nouă - Hard Service':`Solicitare nouă (${LANG_NAMES[lang]}) - Hard Service`,
  text: `Solicitare de pe hsmarketing.ro

Nume: ${[nume,prenume].filter(Boolean).join(' ')}
Email: ${email}
Telefon: ${telefon}
Serviciu: ${serviciu || 'Neselectat'}
Limba site-ului: ${LANG_NAMES[lang]}

Mesaj:
${mesaj}`,
});


return NextResponse.json({ ok: true });
  }catch(err){if(key)recent.delete(key);const smtpError = err as {
  code?: string;
  command?: string;
  responseCode?: number;
  message?: string;
};

console.error('Contact send error:', {
  code: smtpError.code,
  command: smtpError.command,
  responseCode: smtpError.responseCode,
  message: smtpError.message,
});return NextResponse.json({error:MESSAGES[lang].failed},{status:500});}
}
