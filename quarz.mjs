import http2 from 'http2';
import readline from 'readline';
import fs from 'fs';

const config = JSON.parse(fs.readFileSync('./config.json', 'utf8'));

const { patchpassword, patchtoken, deletepassword, deletetoken, serverid, vanityurl } = config;

let mfaToken1;
let mfaToken2;

const headers1 = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) nosniff/1.0.9164 Chrome/124.0.6367.243 Electron/30.2.0 Safari/537.36",
  Authorization: patchtoken,
  "Content-Type": "application/json",
  Cookie: "__dcfduid=e4b41870c0ea11ef8a7146a8012bdadc; __sdcfduid=e4b41870c0ea11ef8a7146a8012bdadc03493787d783a0a0e2f5bb4db161f4576d6b6e54f9daa8327c5fd3f8134d09c4; __cfruid=4389eaa152d58b286c2a2fbc722d11935cc63ac2-1739269782; _cfuvid=1Hc58Q1Yo6cXIWud4hS1_R5QFZMAJiiOVrOJIbWWkjI-1739269782714-0.0.1.1-604800000; cf_clearance=BdF_ewiRLaPoYyreIprXJkSVWfXVCQMQ1h7MIt1mY_o-1739277321-1.2.1.1-JmKhJ2BweCe_XyyQVVm5dNUm.fDE6NVE27a_qVOMTDXYsq_5dEoSObcNJfqQs2Lw5UC8mmAQ72IvYgqx3EjfL2inLPj7SqQJEfY6Cd2RT1FbZDqW.XVk60yGUBLqH8eoH9cp_UP_D.df5583FWOR3NKcdVtXVqd3SEntmDoIe1WVDVkf9f4U_LRIioqUfA3zqrWFSDYK7ZQb0eoG_PBi7Ps_cxnparGFk3Q.xOF4xhNXLOuYOt6piurTczIxdITUy5tUHvLlW5S4in5fzEqQ762fw8I2PhChSov7LV1x0Og",
  "X-Super-Properties": "eyJvcyI6IkFuZHJvaWQiLCJicm93c2VyIjoiQW5kcm9pZCBDaHJvbWUiLCJkZXZpY2UiOiJBbmRyb2lkIiwic3lzdGVtX2xvY2FsZSI6InRyLVRSIiwiYnJvd3Nlcl91c2VyX2FnZW50IjoiTW96aWxsYS81LjAgKExpbnV4OyBBbmRyb2lkIDYuMDsgTmV4dXMgNSBCdWlsZC9NUkE1OE4pIEFwcGxlV2ViS2l0LzUzNy4zNiAoS0hUTUwsIGxpa2UgR2Vja28pIENocm9tZS8xMzEuMC4wLjAgTW9iaWxlIFNhZmFyaS81MzcuMzYiLCJicm93c2VyX3ZlcnNpb24iOiIxMzEuMC4wLjAiLCJvc192ZXJzaW9uIjoiNi4wIiwicmVmZXJyZXIiOiJodHRwczovL2Rpc2NvcmQuY29tL2NoYW5uZWxzL0BtZS8xMzAzMDQ1MDIyNjQzNTIzNjU1IiwicmVmZXJyaW5nX2RvbWFpbiI6ImRpc2NvcmQuY29tIiwicmVmZXJyZXJfY3VycmVudCI6IiIsInJlZmVycmluZ19kb21haW5fY3VycmVudCI6IiIsInJlbGVhc2VfY2hhbm5lbCI6InN0YWJsZSIsImNsaWVudF9idWlsZF9udW1iZXIiOjM1NTYyNCwiY2xpZW50X2V2ZW50X3NvdXJjZSI6bnVsbCwiaGFzX2NsaWVudF9tb2RzIjpmYWxzZX0="
};

const headers2 = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) nosniff/1.0.9164 Chrome/124.0.6367.243 Electron/30.2.0 Safari/537.36",
  Authorization: deletetoken,
  "Content-Type": "application/json",
  Cookie: "__dcfduid=e4b41870c0ea11ef8a7146a8012bdadc; __sdcfduid=e4b41870c0ea11ef8a7146a8012bdadc03493787d783a0a0e2f5bb4db161f4576d6b6e54f9daa8327c5fd3f8134d09c4; __cfruid=4389eaa152d58b286c2a2fbc722d11935cc63ac2-1739269782; _cfuvid=1Hc58Q1Yo6cXIWud4hS1_R5QFZMAJiiOVrOJIbWWkjI-1739269782714-0.0.1.1-604800000; cf_clearance=BdF_ewiRLaPoYyreIprXJkSVWfXVCQMQ1h7MIt1mY_o-1739277321-1.2.1.1-JmKhJ2BweCe_XyyQVVm5dNUm.fDE6NVE27a_qVOMTDXYsq_5dEoSObcNJfqQs2Lw5UC8mmAQ72IvYgqx3EjfL2inLPj7SqQJEfY6Cd2RT1FbZDqW.XVk60yGUBLqH8eoH9cp_UP_D.df5583FWOR3NKcdVtXVqd3SEntmDoIe1WVDVkf9f4U_LRIioqUfA3zqrWFSDYK7ZQb0eoG_PBi7Ps_cxnparGFk3Q.xOF4xhNXLOuYOt6piurTczIxdITUy5tUHvLlW5S4in5fzEqQ762fw8I2PhChSov7LV1x0Og",
  "X-Super-Properties": "eyJvcyI6IkFuZHJvaWQiLCJicm93c2VyIjoiQW5kcm9pZCBDaHJvbWUiLCJkZXZpY2UiOiJBbmRyb2lkIiwic3lzdGVtX2xvY2FsZSI6InRyLVRSIiwiYnJvd3Nlcl91c2VyX2FnZW50IjoiTW96aWxsYS81LjAgKExpbnV4OyBBbmRyb2lkIDYuMDsgTmV4dXMgNSBCdWlsZC9NUkE1OE4pIEFwcGxlV2ViS2l0LzUzNy4zNiAoS0hUTUwsIGxpa2UgR2Vja28pIENocm9tZS8xMzEuMC4wLjAgTW9iaWxlIFNhZmFyaS81MzcuMzYiLCJicm93c2VyX3ZlcnNpb24iOiIxMzEuMC4wLjAiLCJvc192ZXJzaW9uIjoiNi4wIiwicmVmZXJyZXIiOiJodHRwczovL2Rpc2NvcmQuY29tL2NoYW5uZWxzL0BtZS8xMzAzMDQ1MDIyNjQzNTIzNjU1IiwicmVmZXJyaW5nX2RvbWFpbiI6ImRpc2NvcmQuY29tIiwicmVmZXJyZXJfY3VycmVudCI6IiIsInJlZmVycmluZ19kb21haW5fY3VycmVudCI6IiIsInJlbGVhc2VfY2hhbm5lbCI6InN0YWJsZSIsImNsaWVudF9idWlsZF9udW1iZXIiOjM1NTYyNCwiY2xpZW50X2V2ZW50X3NvdXJjZSI6bnVsbCwiaGFzX2NsaWVudF9tb2RzIjpmYWxzZX0="
};

const http2Request = async (method, path, customHeaders = {}, body = null) => new Promise((resolve, reject) => {
  const client = http2.connect("https://canary.discord.com");
  const req = client.request({ ":method": method, ":path": path, ...customHeaders });
  let data = "";
  req.on("response", () => {
    req.on("data", (chunk) => {
      data += chunk;
    });
    req.on("end", () => {
      resolve(data);
      client.close();
    });
  });
  req.on("error", (err) => {
    reject(err);
    client.close();
  });
  if (body) req.write(body);
  req.end();
});

async function requestTicket1() {
  try {
    const initialResponse = await http2Request("PATCH", `/api/guilds/0/vanity-url`, headers1);
    const data = JSON.parse(initialResponse);
    if (data.code === 60003) {
      const ticket1 = data.mfa.ticket;
      console.log({ "[!]" : "Initializing Process for MFA1" });
      await mfa1(ticket1);
    }
  } catch (error) {}
}

async function mfa1(ticket1) {
  try {
    const mfaResponse = await http2Request("POST", "/api/v9/mfa/finish", {
      ...headers1, 
      "Content-Type": "application/json"
    }, JSON.stringify({
      ticket: ticket1,
      mfa_type: "password",
      data: patchpassword
    }));
    
    const responseData = JSON.parse(mfaResponse);
    if (responseData.token) {
      mfaToken1 = responseData.token;
      console.log({ "[!]" : `MFA1 Initialized Successfully`, token: `${mfaToken1.slice(0, 5)}` });
      await requestTicket2();
    }
  } catch (error) {}
}

async function requestTicket2() {
  try {
    const initialResponse = await http2Request("PATCH", `/api/guilds/0/vanity-url`, headers2);
    const data = JSON.parse(initialResponse);
    if (data.code === 60003) {
      const ticket2 = data.mfa.ticket;
      console.log({ "[!]" : "Initializing Process for MFA2" });
      await mfa2(ticket2);
    }
  } catch (error) {}
}

async function mfa2(ticket2) {
  try {
    const mfaResponse = await http2Request("POST", "/api/v9/mfa/finish", {
      ...headers2, 
      "Content-Type": "application/json"
    }, JSON.stringify({
      ticket: ticket2,
      mfa_type: "password",
      data: deletepassword
    }));
    
    const responseData = JSON.parse(mfaResponse);
    if (responseData.token) {
      mfaToken2 = responseData.token;
      console.log({ "[!]" : `MFA2 Initialized Successfully`, token: `${mfaToken2.slice(0, 5)}` });
      confirmAction();
    }
  } catch (error) {}
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function confirmAction() {
  rl.question('Enter Tusuna Basin', async () => {
    await deleteInvite();
    patchVanityUrl();
    rl.close();
  });
}

async function deleteInvite() {
  try {
    const currentHeaders = { ...headers2 };
    currentHeaders["X-Discord-MFA-Authorization"] = mfaToken2;
    currentHeaders["Cookie"] = `__Secure-recent_mfa=${mfaToken2}`;

    const deleteResponse = await http2Request("DELETE", `/api/invite/${vanityurl}`, currentHeaders);
    const responseData = JSON.parse(deleteResponse);
  } catch (error) {}
}

async function patchVanityUrl() {
  try {
    const currentHeaders = { ...headers1 };
    currentHeaders["X-Discord-MFA-Authorization"] = mfaToken1;
    currentHeaders["Cookie"] = `__Secure-recent_mfa=${mfaToken1}`;

    const patchResponse = await http2Request("PATCH", `/api/guilds/${serverid}/vanity-url`, currentHeaders, JSON.stringify({ code: vanityurl }));

    const responseData = JSON.parse(patchResponse);
	console.error(`${JSON.stringify(responseData)}`);
  } catch (error) {}
}

requestTicket1();
