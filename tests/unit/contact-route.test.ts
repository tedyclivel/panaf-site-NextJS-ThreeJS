import {afterEach,beforeEach,describe,it,expect,vi} from 'vitest';
import {POST} from '../../src/app/api/contact/route';
const valid={name:'Client Test',phone:'+237 600000000',email:'test@example.com',subject:'Construction',message:'Je souhaite des renseignements.',website:'',consent:true};
const request=(data:unknown)=>new Request('https://example.test/api/contact',{method:'POST',headers:{'Content-Type':'application/json','x-vercel-forwarded-for':'192.0.2.1'},body:JSON.stringify(data)});
const mockResponse=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}});
describe('route contact (fournisseurs simulés)',()=>{
 beforeEach(()=>{vi.stubEnv('CONTACT_ENABLED','true');vi.stubEnv('EMAIL_PROVIDER_API_KEY','fake-test');vi.stubEnv('CONTACT_TO_EMAIL','to@example.com');vi.stubEnv('CONTACT_FROM_EMAIL','from@example.com');vi.stubEnv('RATE_LIMIT_URL','https://redis.example.com');vi.stubEnv('RATE_LIMIT_TOKEN','fake-test-token')});
 afterEach(()=>{vi.unstubAllEnvs();vi.unstubAllGlobals()});
 it('rejette un formulaire invalide ou un piège anti-spam',async()=>{const f=vi.fn();vi.stubGlobal('fetch',f);expect((await POST(request({...valid,consent:false}))).status).toBe(400);expect((await POST(request({...valid,website:'spam'}))).status).toBe(400);expect(f).not.toHaveBeenCalled()});
 it('refuse l’envoi non activé',async()=>{vi.stubEnv('CONTACT_ENABLED','false');expect((await POST(request(valid))).status).toBe(503)});
 it('transmet par le fournisseur simulé',async()=>{const f=vi.fn().mockResolvedValueOnce(mockResponse([{result:1},{result:1}])).mockResolvedValueOnce(mockResponse({id:'test'}));vi.stubGlobal('fetch',f);const r=await POST(request(valid));expect(r.status).toBe(200);expect(await r.json()).toEqual({ok:true});expect(f).toHaveBeenCalledTimes(2);expect(f.mock.calls[1][0]).toBe('https://api.resend.com/emails')});
 it('bloque la limite de débit',async()=>{const f=vi.fn().mockResolvedValueOnce(mockResponse([{result:6},{result:0}]));vi.stubGlobal('fetch',f);expect((await POST(request(valid))).status).toBe(429);expect(f).toHaveBeenCalledTimes(1)});
 it('gère une panne de fournisseur sans faux succès',async()=>{const f=vi.fn().mockResolvedValueOnce(mockResponse([{result:1},{result:1}])).mockResolvedValueOnce(mockResponse({},500));vi.stubGlobal('fetch',f);expect((await POST(request(valid))).status).toBe(502)});
 it('échoue fermé quand le service anti-spam est indisponible',async()=>{vi.stubGlobal('fetch',vi.fn().mockRejectedValue(new Error('offline')));expect((await POST(request(valid))).status).toBe(503)});
});