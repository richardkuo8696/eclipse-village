// 獨立程序，測試才能真的把配對服務關掉再打開。
import { PeerServer } from 'peer';
PeerServer({ port: Number(process.argv[2]) || 0, host: '127.0.0.1', path: '/' }, (server) => process.send(server.address().port));
