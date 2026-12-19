import https from "node:https";
import dns from "node:dns";

const FREEBOX_HOST = "mafreebox.freebox.fr";

export function createFreeboxAgent(freeboxIp) {
  return new https.Agent({
    lookup: (hostname, options, callback) => {
      if (hostname === FREEBOX_HOST && freeboxIp) {
        return options.all
          ? callback(null, [{ address: freeboxIp, family: 4 }])
          : callback(null, freeboxIp, 4);
      }
      return dns.lookup(hostname, options, callback);
    },
  });
}

