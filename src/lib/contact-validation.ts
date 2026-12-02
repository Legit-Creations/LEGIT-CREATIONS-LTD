export interface ContactPayload { name:string; email:string; organization:string; inquiry:string; message:string; website:string }
export type ContactValidationResult = { success:true; data:ContactPayload } | { success:false; error:string };
const EMAIL_PATTERN=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const readText=(value:unknown):string=>typeof value==="string"?value.trim():"";
export function validateContactPayload(input:unknown,allowedInquiries:readonly string[]):ContactValidationResult {
 if(!input||typeof input!=="object"||Array.isArray(input)) return {success:false,error:"Please check your details and try again."};
 const body=input as Record<string,unknown>;
 const data:ContactPayload={name:readText(body.name),email:readText(body.email).toLowerCase(),organization:readText(body.organization),inquiry:readText(body.inquiry),message:readText(body.message),website:readText(body.website)};
 if(!data.name||!data.email||!data.inquiry||!data.message) return {success:false,error:"Please complete all required fields."};
 if(data.name.length>100||data.organization.length>120) return {success:false,error:"Please shorten the name or organisation field."};
 if(data.email.length>254||!EMAIL_PATTERN.test(data.email)) return {success:false,error:"Please enter a valid email address."};
 if(!allowedInquiries.includes(data.inquiry)) return {success:false,error:"Please select a valid enquiry type."};
 if(data.message.length<10||data.message.length>2000) return {success:false,error:"Your message must be between 10 and 2,000 characters."};
 return {success:true,data};
}
export function escapeHtml(value:string):string { return value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"); }
