/**
 * 自动引入模板，在原有 sw-precache 插件默认模板基础上做的二次开发
 *
 * 因为是自定导入的模板，项目一旦生成，不支持随 sw-precache 的版本自动升级。
 * 可以到 Lavas 官网下载 basic 模板内获取最新模板进行替换
 *
 */

/* eslint-disable */

'use strict';

var precacheConfig = [["/2024/10/08/cs/enviroment/hexo github搭建博客/index.html","c121a4204a4bbfd461ac45a609dbc74e"],["/2024/10/13/cs/enviroment/dabian/index.html","f41456f746805b42e0f8178fbfa3b11d"],["/2024/10/14/cs/web/sqli-labs/sqli-labs-less_1,4,11/index.html","866b4d66b179bb1a8a6a743ef175fcb6"],["/2024/10/30/cs/web/sqli-labs/sqli-labs-less_7,8/index.html","ba3e8b6c7e781759dad53c4289bedae9"],["/2024/11/07/cs/enviroment/v-for中控制特定元素/index.html","f2756ec625ac4de7365e1c07f3e7b4e3"],["/2024/11/08/cs/algo/二叉数非递归遍历/index.html","39d7f4deefa5baf00125e50e946cc2f6"],["/2024/11/08/cs/misc/进程使用端口记录/index.html","0c9d2da8ac9e401fd0830e4782b62afa"],["/2024/11/08/cs/web/python/bottle_反序列化[xyctf2025]signin/index.html","877eccc2917ca42d4332f5d59d5b6b76"],["/2024/11/10/cs/enviroment/hexo-neat不能压缩部分js文件-解决/index.html","24ceb9ae6dc3e379483883c20b833093"],["/2024/11/11/cs/enviroment/Hexo的md解析器将半角单引号转换成全角/index.html","fedd57cfae4931bb14321417d8a46f2b"],["/2024/11/20/cs/web/sqli-labs/sqli-labs-less-1-10/index.html","58e7c70524884ccf234478a469fbbf7f"],["/2024/11/22/cs/web/sqli-labs/sqli-labs-less-11-22/index.html","343b4e8d3e10bd43d6c15df497312a40"],["/2024/11/24/cs/web/sqli-labs/sqli-labs-less-23-27/index.html","a20c4f729da3f0becf78c06cc3fc697a"],["/2024/11/28/cs/web/sqli-labs/sqli-labs-less-28-37/index.html","bb461d0af4aba38a1cbfac06851b9c05"],["/2024/12/04/cs/web/sqli-labs/sqli-labs-less-35-45/index.html","60316e2b036ad284e18e15c4398e7b03"],["/2024/12/07/cs/web/upload-labs/upload-labs/index.html","3b873fd547bef7a7ebbdb63674f68c91"],["/2025/04/20/cs/web/sqli-labs/[xyctf2025]ezsql/index.html","6877f4a09b7804a3e9b8cdeb3831c13a"],["/2025/05/03/cs/web/php/php无参RCE/index.html","54143a8e6d2b40d19bcdb94423410656"],["/2025/05/10/cs/enviroment/安卓动态调试环境/index.html","00e95295d7286a187566c5c684027103"],["/2025/05/12/cs/enviroment/php调试环境/index.html","067ff4675c583c98abda4a95eb2cb7e3"],["/2025/08/16/cs/web/python/SSTI-jinja_/index.html","6dea12eb8ecb6a63f6ebfde62792a50c"],["/2025/08/22/cs/enviroment/intel单核显SR-IOV虚拟化直通QEMU_KVM/index.html","c98fec6664a88247c93bc94d7346a00d"],["/2025/10/23/cs/web/php/php长度限制_字符限制RCE/index.html","6fb29e2099a8893f436f50e047392d3d"],["/2025/10/29/cs/web/php/[geek2025]popself/index.html","76e7d1469b3e62270ed9ba832c0aeb0b"],["/2025/12/12/cs/enviroment/podman容器图形应用/index.html","65f69ad1f4cf9ebfc64529cf7ec5fff4"],["/2025/12/22/cs/enviroment/RX6000系A卡加速yolo11训练/index.html","febb584b675ee65740fc97282dce3cd0"],["/2026/01/22/cs/reverse/ida使用/index.html","d35f60b6a955c449a523554318d30fa5"],["/2026/03/22/cs/algo/bfs错误/index.html","b1d5ce72ba2237b8786bc7e4565db039"],["/2026/05/03/cs/web/http/hgame/index.html","e53fd0b7730d1d8e6d7756a50ae1642c"],["/2026/08/29/cs/pentest/[sqli-jeecg-boot]脱敏/index.html","436a0304659c450353a1b1aa25899172"],["/2026/09/02/cs/pentest/资产收集/index.html","ae9d6ed1aae0201b0e5a8c8a20cfb44a"],["/2026/11/26/cs/enviroment/easytier-cloudflare-tunnel/index.html","1f4573ee4bebf1580357f1f5799b6e44"],["/2026/11/26/cs/enviroment/easytier-cloudflare-tunnel2/index.html","f30db9410236b7246e40b0ae48e7f7ba"],["/archives/2024/10/index.html","a7e66fe38da581b31bc1b3d195a62516"],["/archives/2024/11/index.html","b2c3427886ea86052cf0789f50015cff"],["/archives/2024/12/index.html","5b4bb9da6bf8739664b30d696cd1f486"],["/archives/2024/index.html","56c96ff6e33a5b8f866ab6498569dbf4"],["/archives/2024/page/2/index.html","966a49041ac76c28503aefd24d47c887"],["/archives/2025/04/index.html","1e55651bf6f9fafd713395ba5f4d7b52"],["/archives/2025/05/index.html","65405680ffff8e3ded6f53756210c79c"],["/archives/2025/08/index.html","68a19c7c80c002e6c3bf344749c9d6b4"],["/archives/2025/10/index.html","91113307be94005a586bf8cb59417762"],["/archives/2025/12/index.html","6de9f117a4252cc93858b16f58d8cbf0"],["/archives/2025/index.html","129e55d31c1068188bdcad9539e48322"],["/archives/2026/01/index.html","137fa0caa34040fb01a5fd1f766cbc19"],["/archives/2026/03/index.html","7eed1e46594890c2e140a33256f5b3b6"],["/archives/2026/05/index.html","3c7b7d44c5c7a3609f497fc7045a8455"],["/archives/2026/08/index.html","26534f82efab21eb6aa0a0887f643cf4"],["/archives/2026/09/index.html","88905505af10c27f8c6286f907b3e1f2"],["/archives/2026/11/index.html","af693f752469f4498c4b32544e441a5b"],["/archives/2026/index.html","d7ab1336b7008cae534caf82ba5e68f8"],["/archives/index.html","8038c8616acb23262ab4528be9e6f714"],["/archives/page/2/index.html","94c862c1c78bb77ffec3360517ac7d39"],["/archives/page/3/index.html","8bf1d2a35d252643053a704f7080ef6a"],["/archives/page/4/index.html","9faf338177a0c06cd7f66a067055b992"],["/categories/algo/index.html","36d524f4844dfda289e07e05f10d824f"],["/categories/index.html","7a0cf46929f1c23aa439fa86fb1b8a48"],["/categories/misc/index.html","62970bea823fdfd50824d439c2b6d368"],["/categories/pentest/index.html","84c7873b44a61c3819555f5172fd977b"],["/categories/php/RCE/index.html","007e74e0da1884bf72a43af9f84c102a"],["/categories/php/index.html","5092c8abc195e6c5b267ed3c3e74b2e5"],["/categories/php/unserialize/index.html","8c5f10ab8dbe2ae026e5a9a54e7428db"],["/categories/python/SSTI/index.html","ccf5c1f070fee9196f456d3563b916a9"],["/categories/python/index.html","6e7cde1b10717ca25937fcd01c46190e"],["/categories/reverse/ida/index.html","8cc349f400eca1f7e03d13ff6c5cd3f1"],["/categories/reverse/index.html","60ffd8e760cac6fedca93621aee6c8ec"],["/categories/sqli/index.html","79312af39355a335167d5e8bd90c01f2"],["/categories/upload/index.html","62d7dabd79354db22a691f08aa13944a"],["/categories/web/index.html","ff091c28038a2801f8fa6a157dbddea1"],["/categories/web/php/index.html","a59aea3d2c47e8477c8691069df2201f"],["/categories/web/python/index.html","1719d6ec43b34ca4014fa6928a84cd79"],["/categories/web/python/unserialize/index.html","619cf9a6cea1ac5beff3f3b253e4729d"],["/categories/web/python/unserialize/pickle/index.html","eb38580cc73c7edea4182608b27961e1"],["/categories/环境/dotfile/index.html","9bd1297d054e0af31d09cca99756bd36"],["/categories/环境/hexo/index.html","3191974f581ef5ee400798b91f8738c3"],["/categories/环境/index.html","f1d0b64d11cc637d0dd1e40b48a723ec"],["/categories/环境/mobile/index.html","a95fa2b87344dc2d4e89099f9d316f2b"],["/categories/环境/page/2/index.html","179172777f5f58f687a5a3b1d121d42b"],["/categories/环境/php/index.html","e19b9d41c941c5fe8f6b536f8c0a0dc8"],["/categories/环境/vue3/index.html","a62075254bc9d20e470802b99305af17"],["/categories/环境/修复/index.html","5e4ca9b491ebd88053cee6e81fa3a9a1"],["/categories/环境/虚拟化/index.html","59ed4cd82e006895ce22a7575acbff92"],["/css/main.css","16814fd260258f9b88b26515c62876bc"],["/css/noscript.css","22e49a5862796babefaa08187b3e0cb2"],["/images/CSDN Fastjson 反序列化漏洞/IMG-20261027115407.png","5d714c7680022d181bd87a80c58e88be"],["/images/CSDN Fastjson 反序列化漏洞/IMG-20261027115430.png","d4a64bae3924fed2807781448d44173c"],["/images/CSDN Fastjson 反序列化漏洞/IMG-20261027120552.png","5b1b53bbaa1f629d6110ac0ca52efd02"],["/images/CSDN Fastjson 反序列化漏洞/IMG-20261027120611.png","9776588c7f7fad2516f1403b04ae9ddf"],["/images/Image_1794934928049_802 1.jpg","ac3c2a84e97280ed37d8fdf6b163fda3"],["/images/Image_1794934928049_802.jpg","ac3c2a84e97280ed37d8fdf6b163fda3"],["/images/Pasted image 20261013165752.png","848b7ca128b713600fa39ef033958e05"],["/images/Pasted image 20261013165806.png","848b7ca128b713600fa39ef033958e05"],["/images/RX6000系A卡加速yolo11训练/BoxF1_curve.png","adab676ec97a581793af76ffdeaa8d55"],["/images/RX6000系A卡加速yolo11训练/BoxPR_curve.png","8e1307bc3a45f9442622100d3f27e777"],["/images/RX6000系A卡加速yolo11训练/traing.png","d6ad320c8b8091054839bdbef1236eb8"],["/images/RX6000系A卡加速yolo11训练/tree.png","99b1fd67d86b39b67004be150156b40e"],["/images/RX6000系A卡加速yolo11训练/val_batch2_labels.jpg","0eeac947affe7f6a0541aa4793eec29c"],["/images/RX6000系A卡加速yolo11训练/val_batch2_pred.jpg","500b21ab52f71ac7e70b588dda50f3d1"],["/images/apple-touch-icon-next.png","fce961f0bd3cd769bf9c605ae6749bc0"],["/images/avatar.gif","bfe261f101725ead9363904cfcd95968"],["/images/easytier-cloudflare-tunnel2/IMG-20261123163644.png","cb049f1507c947c65f81250921f34d2e"],["/images/favicon-16x16-next.png","b8975923a585dbaa8519a6068e364947"],["/images/favicon-32x32-next.png","5a029563fe3214c96f68b46556670ea1"],["/images/hexo-neat不能压缩部分js/1.jpg","e20f70d47b59e1ff149a26dc9fffe577"],["/images/hexo-neat不能压缩部分js/2.jpg","bf9bb7ce053f8fa2eb93506ba52c253b"],["/images/ida使用/引用.png","04b8f3bf7d9123ce2b6010223e227301"],["/images/ida使用/插入结构体.png","3ba09e9da9754a94ba5dbb0476d43cb7"],["/images/ida使用/搞错了.png","dd6529ce6b236c188de81e4f5d1561b3"],["/images/logo-algolia-nebula-blue-full.svg","32d3e013eab081a46228a9711401a69a"],["/images/logo.svg","9278d16cf8d2e7473b4e646cbbc28075"],["/images/pentest/jbsqli.png","e6bcc72f567e8f8e234435ca6bc2d056"],["/images/pentest/mssqli.png","be3f6ef4bc2820c9f77aa5781c3cde21"],["/images/pentest/mssqli1.png","1b705163571b8c79f80174d87502716c"],["/images/pentest/mssqli2.png","edf2482e9265ff0240faf6b2e6d65141"],["/images/php_SSTI/Smarty引擎.png","db8e6dcf861e44b9af3798ab9de6a6a8"],["/images/php_SSTI/Smarty文档.png","f1c84ce2d975329d7b6d037a245fe4ac"],["/images/php_SSTI/点位.png","16e5da53f3b2726265660f81e16051a7"],["/images/php_rce/1.png","43301ac6d960666237380cd07c96a5e7"],["/images/php_rce/2.png","a717e7cb7944d91ae39b946d56f8d927"],["/images/php无参RCE/1.png","43301ac6d960666237380cd07c96a5e7"],["/images/php无参RCE/2.png","a717e7cb7944d91ae39b946d56f8d927"],["/images/sqli-labs/20.jpg","1d1d981394f46d9e2d06086d4021b2b9"],["/images/sqli-labs/sqli-labs-less_1,4,11.png","5244113df53e42d393b5050e019559a1"],["/images/tmp/Hgame_mcp.png.png","9a1a572ac4c0c375f13979e84c7dd843"],["/images/upload-labs/1.1.png","2211acaf339e4e08d2a45a5e5514024d"],["/images/upload-labs/pass-2.1.png","3e19419a4ae632c7f2313cf86e4f2c8c"],["/images/vscode配置cmake环境/1.jpg","7764cdef9499b85a89281d9f68200c60"],["/images/vscode配置cmake环境/2.jpg","b558fb722bd65f999f1baadf134896fc"],["/images/vscode配置cmake环境/3.jpg","9aef281ce55e85869733acf624d904d2"],["/images/vscode配置cmake环境/4.jpg","1c1be0ed45b13affbef1e7bea15807c4"],["/images/vscode配置cmake环境/5.jpg","1594bddd580cf6f10eb05f3e417e3e5b"],["/images/外部/新版flask的pin码计算/3475290-20241105210542327-144503_2e2f28ea60d4400aa.png","24397ac27d6e4492ff3d01460df60d7d"],["/images/外部/新版flask的pin码计算/3475290-20241105210542526-210443_61d514a0f5b2447ea.png","01df6015608c26aa92ebb0ef73ae2b3f"],["/images/外部/新版flask的pin码计算/3475290-20241105210542722-215211_7f2eaa82683440ab9.png","aa542b02630507bf123d1b5e75bfe93a"],["/images/外部/新版flask的pin码计算/3475290-20241105210542869-210109_f4086838ba3e4e0d9.png","0881ac75abbb73b62533e56f2a97c80c"],["/images/外部/新版flask的pin码计算/3475290-20241105210543110-182782_b8f087b38c284834b.png","d95a688f84876a4f4384ae37d2833b89"],["/images/外部/新版flask的pin码计算/3475290-20241105210543380-808680_d180df3b06bd4ee8b.png","ab986e1cbe19ffd129e1329a3673eaf9"],["/images/外部/新版flask的pin码计算/3475290-20241105210543570-100418_7c933b5dfdd94f969.png","92b8875253a1b308f18013c3edbbdb2d"],["/images/外部/新版flask的pin码计算/3475290-20241105210543852-837886_c02ac0ee16e349939.png","afb830ff5831a55891f9b30f2452cf23"],["/images/外部/新版flask的pin码计算/3475290-20241105210544074-556149_65117fc5b6dd4d678.png","bed94370ddc18dac573d680e7833abff"],["/images/外部/新版flask的pin码计算/3475290-20241105210544268-223023_612649b429d4407db.png","c71bf600f817e101cae944dbabd9060b"],["/images/外部/新版flask的pin码计算/3475290-20241105210544479-192560_3171553a0f0b4332b.png","8507a2a447bda25a56b6b30a4dff3bfb"],["/images/外部/新版flask的pin码计算/3475290-20241105210544774-137777_16b6bfcb83fc47eca.png","f4c2f81480415053dc99711f17ee1a0e"],["/images/外部/新版flask的pin码计算/3475290-20241105210544968-733520_2ae0b457e540478ca.png","9c90a02702cb3bcd6c7ec32c414cb93d"],["/images/外部/新版flask的pin码计算/3475290-20241105210545159-109972_3d2066c2960e4254b.png","739a24ab1bc108088f5dc73261e0f49c"],["/images/外部/新版flask的pin码计算/3475290-20241105210545385-211814_37c9da40bd344726b.png","9b17a59f1a3c24d5c3907e34476514e7"],["/images/外部/新版flask的pin码计算/3475290-20241105210545543-126616_3cfef6072067485e9.png","2c3d97fcd05d08ad53c75133114c2101"],["/images/外部/新版flask的pin码计算/3475290-20241105210545699-998906_7f11faee4de5489fb.png","1b9581f0bfb578333717ce1cad6d22a0"],["/images/外部/新版flask的pin码计算/3475290-20241105210545876-708429_f5754a6b719f4f38b.png","ffe920470fd36a0d8a73d577fd08f3a4"],["/images/外部/新版flask的pin码计算/3475290-20241105210546074-271902_e4b3ba03c7c049ceb.png","1a2a31e72ec82b0558f0cfa6f2e8e3b5"],["/images/外部/新版flask的pin码计算/3475290-20241105210546246-191347_f4a5a8bfb2fd485a9.png","850950db59d1fdf2c99dc65e65e27241"],["/images/外部/新版flask的pin码计算/3475290-20241105210546448-110113_9470621b41cc4bd48.png","c1cf7af763b22c4aaa89120f37ff1ca1"],["/images/外部/新版flask的pin码计算/3475290-20241105210547075-879787_80dfc6e28f9043b4a.png","f1e578a3b15fd138628a31f4b500cb5e"],["/images/外部/新版flask的pin码计算/3475290-20241105210547448-158471_b454c365d14c4bf7a.png","63a7d270ea59b62eab136bba711be74c"],["/images/外部/新版flask的pin码计算/3475290-20241105210547676-782393_9076ebed1fd442309.png","1f2bddbbe2e32ad12e4579fb26665220"],["/images/外部/新版flask的pin码计算/3475290-20241105210547846-356458_b2e87a5904994e179.png","39ed587b6d5904bb430f7e04ac6b1696"],["/images/外部/新版flask的pin码计算/3475290-20241105210548031-171835_aedafaecee4d4e329.png","a24ce045887dc47e2557c5e5649d7441"],["/images/外部/新版flask的pin码计算/3475290-20241105210548251-686390_8ea5f3c6e9684d619.png","cb7f2649c52ced22abd3feabe2da81cf"],["/images/外部/新版flask的pin码计算/3475290-20241105210548425-202198_ae6d45774d2a42deb.png","63e723ee30dd93aca4049b4f426a537e"],["/images/安卓动态调试环境/Use_sorce.png","3351cfab8c5beecded4cc6a17ccf5fdd"],["/images/安卓动态调试环境/ida_so.png","a62e89c26176c179114999dce68bb31b"],["/images/安卓动态调试环境/jadx_dbg.png","ab3b090c7244c6bf48ca8a2eb516b784"],["/images/未命名 2/IMG-20261028225823.png","284a2ec9c95894074462fe1f031a3019"],["/images/未命名 2/IMG-20261028225900.png","e0c998a221fd9268bbbae574f1c78d1b"],["/images/未命名 2/IMG-20261028225939.png","85cd5f6c6ade5de7792ab8bf8a3bccbd"],["/images/未命名 2/IMG-20261028230122.png","23327499248b9df06f070666b44c90d9"],["/images/未命名 2/IMG-20261028230538.png","af376e661c569b119424d2b5306038a1"],["/images/未命名 2/IMG-20261028230551.png","575c9906a0518669db8b2050200dd417"],["/images/未命名 5/IMG-20261123162654.png","cb049f1507c947c65f81250921f34d2e"],["/images/算不准/IMG-20261104145314.png","f7f5e1ef7707f97d04654b30cc8e3e76"],["/images/算不准/IMG-20261104154243.png","d0e3641d237b1b7233d3896ccc318b94"],["/index.html","0035f512861f4a77ed251b3fed27a7d3"],["/js/bookmark.js","9bc1c13085300d86541c0d9532235e6a"],["/js/comments-buttons.js","8560bdca22fa8d7f041a2a37efd99de7"],["/js/comments.js","d6996a202a9ad8176a0e39343a974b26"],["/js/config.js","9c844f6ccdb39fdc03e2f53711e2b282"],["/js/motion.js","67aa9fc45e782fc1e92b160ab55e4174"],["/js/next-boot.js","63574b7b401beb4635964da5ff6db35a"],["/js/pjax.js","b8cf673cb986e175da6188379ca8d918"],["/js/schedule.js","b486a529182d17221cc23aef4822c8a8"],["/js/sidebar.js","d8853b489d4477a041bf8855772b48fc"],["/js/third-party/addtoany.js","f5f9c1a37e18a068a6da114fcefca78e"],["/js/third-party/analytics/baidu-analytics.js","59db45f5e16951a2a1f7b8eccfab736a"],["/js/third-party/analytics/google-analytics.js","b24820abff8cf93d384de49f65ebd3ff"],["/js/third-party/analytics/growingio.js","c44a6eadf9abf811c289ff7d7747e1a9"],["/js/third-party/analytics/matomo.js","41e11502744876fd591016942813ea25"],["/js/third-party/chat/chatra.js","603bc9cb6545ddb3ca4d36b2b54337a4"],["/js/third-party/chat/tidio.js","f936b8dfee140067fc309dda016eb9b7"],["/js/third-party/comments/changyan.js","061c14d3ba73ff6256e463f04dace299"],["/js/third-party/comments/disqus.js","abfd13cd9738d2bfbeea54801dbe2418"],["/js/third-party/comments/disqusjs.js","1ad71d07f9cf0784087896f213245957"],["/js/third-party/comments/gitalk.js","85e6378484725ce90671b7d2393b9da3"],["/js/third-party/comments/isso.js","a58076e3d641979e5df4dda05aa21b44"],["/js/third-party/comments/livere.js","efc1869e3bda61d86c8a0d34d10f236e"],["/js/third-party/comments/utterances.js","e49ef86026739b837b5e04b6d017a139"],["/js/third-party/fancybox.js","e4b430abc20e42ff96e68a1a51601403"],["/js/third-party/math/katex.js","2c097169dc8ceb6ca0f1abdb901c49ff"],["/js/third-party/math/mathjax.js","30144af9ee076034740074520e80ecc3"],["/js/third-party/pace.js","4527c8f8b76bdf14e83f7e6ecb620ea1"],["/js/third-party/quicklink.js","9cfc8ba484f5ae03b5902f42c15d623c"],["/js/third-party/search/algolia-search.js","961cc7b833796e6383097656f50c1f63"],["/js/third-party/search/local-search.js","00364b680de714e73845d018e60e08e1"],["/js/third-party/statistics/firestore.js","a45b8765d447cb2132bcd63d026e1910"],["/js/third-party/statistics/lean-analytics.js","76173d4f418ca139dbc4904be5905e88"],["/js/third-party/tags/mermaid.js","3f161c4f1439779555745f8991a3a6d1"],["/js/third-party/tags/pdf.js","907e0778e9c2a384e662702d15932a72"],["/js/third-party/tags/wavedrom.js","3cc40bc51a87927d18edb0ba01cb05f3"],["/js/utils.js","f15f1788b3b9167a08efddc77097742c"],["/page/2/index.html","32e1751a856720a083e44e756421479d"],["/page/3/index.html","10bfe328d9a3c435b2859854362406d5"],["/page/4/index.html","860292e45e533cbcee28b10667343740"],["/sw-register.js","93f6d5e453a2050208a905c9676fb368"],["/tags/RCE/index.html","ba1fb12afe2705d85dc07a473391bf50"],["/tags/SSTI/index.html","85b6b7bad39498efdc755e23bb1a5325"],["/tags/bash/index.html","b785d7772e75cecf55a5929bfa3514e6"],["/tags/bottle/index.html","b2ba9cb2ffe993f1f7ae587797e531bd"],["/tags/c/index.html","866c98676335864e6689cd48542e9f0a"],["/tags/deb/index.html","094ea5b40b5b629b53a7632e42aeeb5f"],["/tags/docker/index.html","be6f671b0103190c2826ce7bee8df6da"],["/tags/flask/index.html","27e8b4dd36758b52d31a321a7c8f0b0a"],["/tags/hexo/index.html","23aa55d246635e43bb4388f89b4a347b"],["/tags/ida/index.html","6d33971477ee7f977c6e332f074fb53f"],["/tags/index.html","ad4c4de59dbdf5d66d850e68b62c5b27"],["/tags/mobile/index.html","180655e6e0fc45ae8e0d1abf2d9a7de8"],["/tags/php/index.html","2b535a96418b61091c14dfb0851886cf"],["/tags/pickle/index.html","8a7a9d805fd53ec2535a7a3a0260029d"],["/tags/podman/index.html","f5e7128b11f9dd3bd6a2acbc44c857c0"],["/tags/pop/index.html","e10347724294e54a49884d5b15a68b02"],["/tags/python/index.html","d5126fba38ddfcfd729edc76dd7495a6"],["/tags/rce/index.html","83c930145511c8bce5342d48c05e555b"],["/tags/re/index.html","344d34eccabebbb3a6becb1af577a7aa"],["/tags/sqli/index.html","a5e081f91a1222e0937d171b6f056502"],["/tags/tricks/index.html","2a64d87b125f8deb543f7c5cd7e94d93"],["/tags/unserialize/index.html","e03e8bb8212a4875e0ee333ea0a66cb0"],["/tags/upload/index.html","82edb4f3f7c9b0fd67ba61eddcf4c4a6"],["/tags/vscode/index.html","d1a9af2f88182b0fb4aaa92ee9cdfef1"],["/tags/vue3/index.html","835ea041fed784aa55dc04f0ae54f36a"],["/tags/web/index.html","b6fc83da7e72673682738746a2a90fde"],["/tags/乱七八糟/index.html","b97b0b1bc951f1acb5280cf94235a472"],["/tags/初见/index.html","2b7052ccc2ba6aad3911938c9782b149"],["/tags/环境/index.html","a13e933072e36e214d374ccbd50d2078"],["/tags/疑难杂症/index.html","6e54488d9e723ba958f45d07aebc7fa4"],["/tags/网络/index.html","e5a64e641bee1d050fe36d111ae42632"],["/tags/虚拟化/index.html","3ef8af20ad18d418acddaf758e1669f8"]];
var cacheName = 'sw-precache-v3--' + (self.registration ? self.registration.scope : '');
var firstRegister = 1; // 默认1是首次安装SW， 0是SW更新


var ignoreUrlParametersMatching = [/^utm_/];


var addDirectoryIndex = function (originalUrl, index) {
    var url = new URL(originalUrl);
    if (url.pathname.slice(-1) === '/') {
        url.pathname += index;
    }
    return url.toString();
};

var cleanResponse = function (originalResponse) {
    // 如果没有重定向响应，不需干啥
    if (!originalResponse.redirected) {
        return Promise.resolve(originalResponse);
    }

    // Firefox 50 及以下不知处 Response.body 流, 所以我们需要读取整个body以blob形式返回。
    var bodyPromise = 'body' in originalResponse ?
        Promise.resolve(originalResponse.body) :
        originalResponse.blob();

    return bodyPromise.then(function (body) {
        // new Response() 可同时支持 stream or Blob.
        return new Response(body, {
            headers: originalResponse.headers,
            status: originalResponse.status,
            statusText: originalResponse.statusText
        });
    });
};

var createCacheKey = function (originalUrl, paramName, paramValue,
    dontCacheBustUrlsMatching) {

    // 创建一个新的URL对象，避免影响原始URL
    var url = new URL(originalUrl);

    // 如果 dontCacheBustUrlsMatching 值没有设置，或是没有匹配到，将值拼接到url.serach后
    if (!dontCacheBustUrlsMatching ||
        !(url.pathname.match(dontCacheBustUrlsMatching))) {
        url.search += (url.search ? '&' : '') +
            encodeURIComponent(paramName) + '=' + encodeURIComponent(paramValue);
    }

    return url.toString();
};

var isPathWhitelisted = function (whitelist, absoluteUrlString) {
    // 如果 whitelist 是空数组，则认为全部都在白名单内
    if (whitelist.length === 0) {
        return true;
    }

    // 否则逐个匹配正则匹配并返回
    var path = (new URL(absoluteUrlString)).pathname;
    return whitelist.some(function (whitelistedPathRegex) {
        return path.match(whitelistedPathRegex);
    });
};

var stripIgnoredUrlParameters = function (originalUrl,
    ignoreUrlParametersMatching) {
    var url = new URL(originalUrl);
    // 移除 hash; 查看 https://github.com/GoogleChrome/sw-precache/issues/290
    url.hash = '';

    url.search = url.search.slice(1) // 是否包含 '?'
        .split('&') // 分割成数组 'key=value' 的形式
        .map(function (kv) {
            return kv.split('='); // 分割每个 'key=value' 字符串成 [key, value] 形式
        })
        .filter(function (kv) {
            return ignoreUrlParametersMatching.every(function (ignoredRegex) {
                return !ignoredRegex.test(kv[0]); // 如果 key 没有匹配到任何忽略参数正则，就 Return true
            });
        })
        .map(function (kv) {
            return kv.join('='); // 重新把 [key, value] 格式转换为 'key=value' 字符串
        })
        .join('&'); // 将所有参数 'key=value' 以 '&' 拼接

    return url.toString();
};


var addDirectoryIndex = function (originalUrl, index) {
    var url = new URL(originalUrl);
    if (url.pathname.slice(-1) === '/') {
        url.pathname += index;
    }
    return url.toString();
};

var hashParamName = '_sw-precache';
var urlsToCacheKeys = new Map(
    precacheConfig.map(function (item) {
        var relativeUrl = item[0];
        var hash = item[1];
        var absoluteUrl = new URL(relativeUrl, self.location);
        var cacheKey = createCacheKey(absoluteUrl, hashParamName, hash, false);
        return [absoluteUrl.toString(), cacheKey];
    })
);

function setOfCachedUrls(cache) {
    return cache.keys().then(function (requests) {
        // 如果原cacheName中没有缓存任何收，就默认是首次安装，否则认为是SW更新
        if (requests && requests.length > 0) {
            firstRegister = 0; // SW更新
        }
        return requests.map(function (request) {
            return request.url;
        });
    }).then(function (urls) {
        return new Set(urls);
    });
}

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(cacheName).then(function (cache) {
            return setOfCachedUrls(cache).then(function (cachedUrls) {
                return Promise.all(
                    Array.from(urlsToCacheKeys.values()).map(function (cacheKey) {
                        // 如果缓存中没有匹配到cacheKey，添加进去
                        if (!cachedUrls.has(cacheKey)) {
                            var request = new Request(cacheKey, { credentials: 'same-origin' });
                            return fetch(request).then(function (response) {
                                // 只要返回200才能继续，否则直接抛错
                                if (!response.ok) {
                                    throw new Error('Request for ' + cacheKey + ' returned a ' +
                                        'response with status ' + response.status);
                                }

                                return cleanResponse(response).then(function (responseToCache) {
                                    return cache.put(cacheKey, responseToCache);
                                });
                            });
                        }
                    })
                );
            });
        })
            .then(function () {
            
            // 强制 SW 状态 installing -> activate
            return self.skipWaiting();
            
        })
    );
});

self.addEventListener('activate', function (event) {
    var setOfExpectedUrls = new Set(urlsToCacheKeys.values());

    event.waitUntil(
        caches.open(cacheName).then(function (cache) {
            return cache.keys().then(function (existingRequests) {
                return Promise.all(
                    existingRequests.map(function (existingRequest) {
                        // 删除原缓存中相同键值内容
                        if (!setOfExpectedUrls.has(existingRequest.url)) {
                            return cache.delete(existingRequest);
                        }
                    })
                );
            });
        }).then(function () {
            
            return self.clients.claim();
            
        }).then(function () {
                // 如果是首次安装 SW 时, 不发送更新消息（是否是首次安装，通过指定cacheName 中是否有缓存信息判断）
                // 如果不是首次安装，则是内容有更新，需要通知页面重载更新
                if (!firstRegister) {
                    return self.clients.matchAll()
                        .then(function (clients) {
                            if (clients && clients.length) {
                                clients.forEach(function (client) {
                                    client.postMessage('sw.update');
                                })
                            }
                        })
                }
            })
    );
});



    self.addEventListener('fetch', function (event) {
        if (event.request.method === 'GET') {

            // 是否应该 event.respondWith()，需要我们逐步的判断
            // 而且也方便了后期做特殊的特殊
            var shouldRespond;


            // 首先去除已配置的忽略参数及hash
            // 查看缓存简直中是否包含该请求，包含就将shouldRespond 设为true
            var url = stripIgnoredUrlParameters(event.request.url, ignoreUrlParametersMatching);
            shouldRespond = urlsToCacheKeys.has(url);

            // 如果 shouldRespond 是 false, 我们在url后默认增加 'index.html'
            // (或者是你在配置文件中自行配置的 directoryIndex 参数值)，继续查找缓存列表
            var directoryIndex = 'index.html';
            if (!shouldRespond && directoryIndex) {
                url = addDirectoryIndex(url, directoryIndex);
                shouldRespond = urlsToCacheKeys.has(url);
            }

            // 如果 shouldRespond 仍是 false，检查是否是navigation
            // request， 如果是的话，判断是否能与 navigateFallbackWhitelist 正则列表匹配
            var navigateFallback = '';
            if (!shouldRespond &&
                navigateFallback &&
                (event.request.mode === 'navigate') &&
                isPathWhitelisted([], event.request.url)
            ) {
                url = new URL(navigateFallback, self.location).toString();
                shouldRespond = urlsToCacheKeys.has(url);
            }

            // 如果 shouldRespond 被置为 true
            // 则 event.respondWith()匹配缓存返回结果，匹配不成就直接请求.
            if (shouldRespond) {
                event.respondWith(
                    caches.open(cacheName).then(function (cache) {
                        return cache.match(urlsToCacheKeys.get(url)).then(function (response) {
                            if (response) {
                                return response;
                            }
                            throw Error('The cached response that was expected is missing.');
                        });
                    }).catch(function (e) {
                        // 如果捕获到异常错误，直接返回 fetch() 请求资源
                        console.warn('Couldn\'t serve response for "%s" from cache: %O', event.request.url, e);
                        return fetch(event.request);
                    })
                );
            }
        }
    });









/* eslint-enable */
