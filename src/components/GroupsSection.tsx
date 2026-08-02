import React, { useState } from "react";

// 1️⃣ كائن البيانات
export const groupsByStageAndGrade: Record<
  string,
  Record<
    string,
    Array<{
      name: string;
      type: "whatsapp" | "facebook" | "telegram";
      url: string;
      students: number;
    }>
  >
> = {
  الروضة: {
    الروضة: [
      { name: "جروب واتساب الروضة 1", type: "whatsapp", url: "https://chat.whatsapp.com/HiMU0v7n0ZWG9guRA4QyWP", students: 120 },
      { name: "جروب واتساب الروضة 2", type: "whatsapp", url: "https://chat.whatsapp.com/JIdC5aXmKjn0gd0MQUVwzW", students: 120 },
      { name: "مميز الروضة واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/KXuDSSVAJm6HfuJGLUi9Ct", students: 140 },
      { name: "جروب تليجرام الروضة", type: "telegram", url: "https://t.me/emtiazkg", students: 220 },
      { name: "جروب فيسبوك الروضة", type: "facebook", url: "https://www.facebook.com/share/Y9TUvoErcG9nDbYR/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
  },
  الابتدائية: {
    "الصف الأول": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/FJLQw9osTvcCS6u7emQPT8?s=cl&p=a&ilr=0&amv=3", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/L98OUe9A2XrCn7B1dgg3LV?s=cl&p=a&ilr=0&amv=3", students: 120 },
      { name: "جروب واتس ٱب الماميز", type: "whatsapp", url: "https://chat.whatsapp.com/GhOl7zTGAqXIRCHq0rteZg?s=cl&p=a&ilr=4", students: 140 },
      { name: "جروب تليجرام الأول الابتدائي", type: "telegram", url: "https://t.me/emtiazg1", students: 220 },
      { name: "جروب فيسبوك الأول الابتدائي", type: "facebook", url: "https://www.facebook.com/share/g/1C9YqnsC1g/", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف الثاني": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/JIekb0ATTP401Ab2txaamB", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/KPBVzisMeqVExLYnqOAcvK", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/BYwvAdRA5UE1UwhnFFMSf9", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/B7oj8azz7Kj1mQ753TQVDa?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/HUmsFkofvqP4ttSLuyyj3m?s=cl&p=a&ilr=0&amv=3", students: 120 },
      { name: "مميز الأول والثاني واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/GhOl7zTGAqXIRCHq0rteZg", students: 140 },
      { name: "جروب تليجرام الثاني", type: "telegram", url: "https://t.me/emtiazg1", students: 220 },
      { name: "جروب فيسبوك الثاني", type: "facebook", url: "https://www.facebook.com/share/g/18TSMoUaFm/", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف الثالث": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/IXUYC2ay1D8027SeFu3QKS", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/J35gbEREiAgKDAyAX51QuU", students: 120 },
      { name: "مميز الأول والثاني واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/GhOl7zTGAqXIRCHq0rteZg", students: 140 },
      { name: "جروب تليجرام الثالث", type: "telegram", url: "https://t.me/emtiazg2", students: 220 },
      { name: "جروب فيسبوك الثالث", type: "facebook", url: "https://www.facebook.com/share/8crM55Uj3g6s6CK8/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف الرابع": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/FQffaP1JDQKEwjk569YRMQ", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/DUsdY0G6k5S31nTWx1qmLP", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/BY8EheQrSFFBDMYmpCxYmA", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/Blxf1JbsbL1DmiZvZFnvs0", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/Ia1nKfIyIjZC4RE6pYjkEv", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/D7XsEl38h36FVz9ElVLvzy", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/FRf3NozX2BnFyjtopcVLuZ", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Gj0odBLex8RIwia7Bwxiyb", students: 120 },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/Db9vO6eNR7J1GqW4AQcjES?s=cl&p=a&ilr=0&amv=3", students: 120 },
      { name: "مميز الثالث والرابع واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/D5DOWgP0h8b0gZgAncIzoH", students: 140 },
      { name: "جروب تليجرام الرابع", type: "telegram", url: "https://t.me/emtiazg3", students: 220 },
      { name: "جروب فيسبوك الرابع", type: "facebook", url: "https://www.facebook.com/share/BijqdSkZPoFSSqFo/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف الخامس": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/DCsUtju8DFdBXWB930Btbd", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/KSv8SE6hZMx6iOvxWsnSUJ", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/CJI3YLU7Vhl8EKMexz3z1z", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/EzpmyI2HuZ7Aj8RILPCFW2", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/JtdjzOAU7YnCqWdIEuLR2k", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/CkG9iZSdV0X7ccP8FnFOss", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/HLDz6UATUz6HdlfR1C8eYv", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/BmlsUscmfIl2xQCzI6nH4D", students: 120 },
      { name: "مميز الثالث والرابع واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/D5DOWgP0h8b0gZgAncIzoH", students: 140 },
      { name: "جروب تليجرام الخامس", type: "telegram", url: "https://t.me/emtiazg4", students: 220 },
      { name: "جروب فيسبوك الخامس", type: "facebook", url: "https://www.facebook.com/share/GJadN67Ze6tW6std/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف السادس": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/F9YXStq31GI8RFTQaobZ0d", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/Ic7moSIRqSq6DI2uBLYqy7", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/KDqIyaiWtOo8ggGCT93mK6", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/HQPswtBzme387vCUU8mwNL", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/FGZvl3CVUJGIXApkIELU1j", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/EYgPt3zfMdxGWtMB1iMzxb", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/HplllB7OgYs6SSsSpaidFM", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Lob6aG1LBrzHzuKmiRmLYM", students: 120 },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/JpuHYAXXH0V3yUNcx2ZcLR?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/FG7VmCZ3fIi8OPqR0Ixk1P?mode=ems_copy_t", students: 120 },
      { name: "مميز الخامس والسادس واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/INJ9L7RXBRm9pNGvi31APb", students: 140 },
      { name: "جروب تليجرام السادس", type: "telegram", url: "https://t.me/emtiazg5", students: 220 },
      { name: "جروب فيسبوك السادس", type: "facebook", url: "https://www.facebook.com/share/PmBD6Fb9H5LWaeXG/?mibextid=A7sQZp", students: 450 },
      { name: "ماسنجر السادس", type: "facebook", url: "https://m.me/ch/AbZlUJ0xnyrgvPr6/?send_source=cm%3Acopy_invite_link", students: 400 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
  },
  الإعدادية: {
    "الصف الأول": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/Jdq5HVmUm6692XD28NNH28", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/LIn37qN7ePu83ddflzd6zQ", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/IsDKHUL02utHPTC7oN68vw", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/K9uWxhrqHchJ6KNCn8AYTT", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/CjphO82plwtKbHPCp3mtm1", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/B6m8WrxoTuD14pA1OHre2s", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/FTGEFQOlFz67UHNLwKCqg5", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/JuXhcPOGUA16d0iaXg8ZuF", students: 120 },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/GvkqitiCxlZKwZhcI4uwN3", students: 120 },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/Jo8U2WoG0221luWleXcS5j?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/I564lr75R44IdhiBYeqOr8?mode=ems_copy_t", students: 120 },
      { name: "ماميز الخامس والسادس واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/INJ9L7RXBRm9pNGvi31APb", students: 140 },
      { name: "جروب تليجرام الأول الإعدادي", type: "telegram", url: "https://t.me/emtiazg6", students: 220 },
      { name: "جروب فيسبوك الأول الإعدادي", type: "facebook", url: "https://www.facebook.com/share/gkeJf4ALfqsZAdir/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف الثاني": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/HmuJiVsSvPXEjCAM3gxMCQ", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/FWUhB0UaVkh7hWSi16Bc4u", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/Ehi4k9Bcd6pLbzPMA044bw", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/D2YN7itIGa8HdwAegQ2gkz", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/FAJzatzclKX1GZwe1PWcJr", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/GkDNWYylOwHEZpVxXWxPFW", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/LOPUv3GUBux9U6ZCyQHEuM", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/EIrz6Ij4rZq0SEJ1NeSlMS", students: 120 },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/GTDPHbF2gL909jxaXQvBiQ", students: 120 },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/HQFeXyrnuroDO3bJ1bcxHL", students: 120 },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/I5SFvlaT2Wb61OCE5H9uS9", students: 120 },
      { name: "جروب واتساب 12", type: "whatsapp", url: "https://chat.whatsapp.com/HSCJ2tsH3Ub9sHnyh8Kk80", students: 120 },
      { name: "جروب واتساب 13", type: "whatsapp", url: "https://chat.whatsapp.com/C4ni6Lg958i6Xq1BWNnt30", students: 120 },
      { name: "جروب واتساب 14", type: "whatsapp", url: "https://chat.whatsapp.com/FCV2uheWS284yn8vrRkcCy", students: 120 },
      { name: "جروب واتساب 15", type: "whatsapp", url: "https://chat.whatsapp.com/L4QNTbTJMWhIAC8aUZOI0f", students: 120 },
      { name: "جروب واتساب 16", type: "whatsapp", url: "https://chat.whatsapp.com/LIKbjbmvssx3zXrBghFpvs", students: 120 },
      { name: "جروب واتساب 17", type: "whatsapp", url: "https://chat.whatsapp.com/EajCaLfHrhQAdbPH1MywYi", students: 120 },
      { name: "جروب واتساب 18", type: "whatsapp", url: "https://chat.whatsapp.com/EdEglP6TJwH0T5zXhK2yaJ", students: 120 },
      { name: "جروب واتساب 19", type: "whatsapp", url: "https://chat.whatsapp.com/CVI7KUuUkKa0EMSGFz2aWT?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 20", type: "whatsapp", url: "https://chat.whatsapp.com/JnxVtQRdFRx3Hj68TeiBVJ?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 21", type: "whatsapp", url: "https://chat.whatsapp.com/LXk8Ns7o3EkLJ8xJ4baQCT?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 22", type: "whatsapp", url: "https://chat.whatsapp.com/CqTnknPe9Is4kd23oANwxl?mode=ems_copy_t", students: 120 },
      { name: "أولياء الأمور إعدادي واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/JMRWpw7lBDCDYtkznE6rtL", students: 140 },
      { name: "جروب تليجرام الثاني الإعدادي", type: "telegram", url: "https://t.me/emtiazprep1", students: 220 },
      { name: "جروب فيسبوك الثاني الإعدادي", type: "facebook", url: "https://www.facebook.com/share/e4vNPsAFb4yrtR1X/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف الثالث": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/GXjyJqtJXmC7DYyNLNykoc", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/DR9ETNlcyhp6Pdt2JuKib1", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/IweOhj3TlCw2pllTPfcp7I", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/IvFD2uJcbEoBONjZ40g6vF", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/LXgMjdaJW5b6NIPILjTs8x", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/I4fawwikeiODgHfSFLXwd0", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/EUJmq4mSl78GJsUHnQXLMS", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Fqh9tAZGOPQBT4KXdv4d7B", students: 120 },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/EXNcsjdIJTb2Dtis7W3XdR", students: 120 },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/JmDPvdUGY2fBAK6YM9bbKp", students: 120 },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/ICc2RLBlJot8HbNiseBgLP", students: 120 },
      { name: "جروب واتساب 12", type: "whatsapp", url: "https://chat.whatsapp.com/GcKoShw0gqX3JiN5jTbVsd?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 13", type: "whatsapp", url: "https://chat.whatsapp.com/D1rJjliHRU888D6D0pjw6j?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 14", type: "whatsapp", url: "https://chat.whatsapp.com/JMRWpw7lBDCDYtkznE6rtL", students: 120 },
      { name: "جروب واتساب 15", type: "whatsapp", url: "https://chat.whatsapp.com/EPzKfGCwfbkGk3Hf6H22cz?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 16", type: "whatsapp", url: "https://chat.whatsapp.com/EckiDx1yASdBKTL8o3cOjp?mode=ems_copy_t", students: 120 },
      { name: "جروب تليجرام الثالث الإعدادي", type: "telegram", url: "https://t.me/emtiazprep2", students: 220 },
      { name: "جروب فيسبوك الثالث الإعدادي", type: "facebook", url: "https://www.facebook.com/groups/755914869307502/?ref=share_group_link&sfnsn=scwspwa&mibextid=KtfwRi", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
  },
  الثانوية: {
    "الصف الأول": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/DfeHGRtwVPR1hnnAFs5Mur", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/Hx8ra040fox06bWXhvC8MK", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/GQUeh3DRfuY9ixGTyrWgnq", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/BcLtsxeL1kdEV96fRQDHfx", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/Fxa2rWlmAAL0CnQZSU6plT", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/LxEO9i2yhg25M1jWgyNGdZ", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/GT0dNwCW2vp6xHRmrEbWFf", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Dg8ccv6WOETF9n1g3w1Y2R", students: 120 },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/DKLZFnEM3ZTH8cux1sTVec", students: 120 },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/DKC1zEJiC1OGBtavC76Tel", students: 120 },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/EMLSv8pBbnc6hiOETx5sTY", students: 120 },
      { name: "أولياء الأمور إعدادي واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/JMRWpw7lBDCDYtkznE6rtL", students: 140 },
      { name: "جروب تليجرام الأول الثانوي", type: "telegram", url: "https://t.me/emtiazprep3", students: 220 },
      { name: "جروب فيسبوك الأول الثانوي", type: "facebook", url: "https://www.facebook.com/share/91v3wsUUqASjhiYw/?mibextid=A7s", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف الثاني": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/HYoLxwBhzbnKjEBye3ZqtC", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/GW58ikxLcOu9XVcDRHHaq0", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/IHx9UoUIylFEjZUFkVD8Zi", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/DSD7S1qw4lD6lshcCBojVX", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/FjZqQak0XJy5OfqW5UwI3M", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/JFisK3QscFD8tlpk4MsBoQ", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/LGMOECxzw5sKxGK1Qml5Ky", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Cl3vJkVM1Bo3u8O87A4kBQ", students: 120 },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/JUIGIsfR1klIXl9BT5af4q", students: 120 },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/IZYaSI45nZHHyWXWbTYn7h", students: 120 },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/HETx42znPjL56WBbofxciN", students: 120 },
      { name: "جروب واتساب 12", type: "whatsapp", url: "https://chat.whatsapp.com/FIcCC7223rnKDxTyg2tEB2?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 13", type: "whatsapp", url: "https://chat.whatsapp.com/K7Y7W4pYiYQKwoBotGJZwj?mode=ems_copy_t", students: 120 },
      { name: "أولياء الأمور الثانوي واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/ISSUPfU2Aj95qdNdYhGCnp", students: 140 },
      { name: "جروب تليجرام الثاني الثانوي", type: "telegram", url: "https://t.me/emtiazsecondary1", students: 220 },
      { name: "جروب فيسبوك الثاني الثانوي", type: "facebook", url: "https://www.facebook.com/share/1jhRLx6hgVkoigWu/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف الثالث": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/CburHIGx7gzHjmOKwuKY8S", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/KKnWvmhfgx51MlgUziXXRG", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/EfMv6mf9G1PIqK0f1eGK9s", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/I02fdIyFxb81MYvYILBKsu", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/Ka0VxJ03PiXBOrH20Oz2YH", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/Hmnts7iMp090MhrrWrEile", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/FlDByweBUA40yqq5oGP2oq", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/LNgrJ01l5sd2SLOCq2uk9a", students: 120 },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/H1niZqznXPbCBwqOKcJN8I", students: 120 },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/B5hPWMOLRo765LgJpWQPRN", students: 120 },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/GqA0zoF585NFZZJJf33jdW", students: 120 },
      { name: "جروب واتساب 12", type: "whatsapp", url: "https://chat.whatsapp.com/HbcKxLhy1g96ts9NHVAGI7?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 13", type: "whatsapp", url: "https://chat.whatsapp.com/If5mVwNivOV0TxhrAZmVMy", students: 120 },
      { name: "أولياء الأمور الثانوي واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/ISSUPfU2Aj95qdNdYhGCnp", students: 140 },
      { name: "جروب تليجرام الثالث الثانوي", type: "telegram", url: "https://t.me/emtiazsecondary2", students: 220 },
      { name: "جروب فيسبوك الثالث الثانوي", type: "facebook", url: "https://www.facebook.com/share/dZBn1d8N5Cyp5czY/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
  },
};

// 2️⃣ مكون React الواجهة التفاعلية
const GroupsSection: React.FC = () => {
  const stages = Object.keys(groupsByStageAndGrade);
  const [selectedStage, setSelectedStage] = useState<string>(stages[0]);

  const grades = Object.keys(groupsByStageAndGrade[selectedStage] || {});
  const [selectedGrade, setSelectedGrade] = useState<string>(grades[0] || "");

  // تحديث الصف المباشر عند تغيير المرحلة
  const handleStageChange = (stage: string) => {
    setSelectedStage(stage);
    const availableGrades = Object.keys(groupsByStageAndGrade[stage] || {});
    setSelectedGrade(availableGrades[0] || "");
  };

  const currentGroups =
    groupsByStageAndGrade[selectedStage]?.[selectedGrade] || [];

  return (
    <section className="py-12 bg-gray-50 dark:bg-zinc-900 transition-colors">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-primary">
          مجموعات وجروبات التواجد
        </h2>

        {/* أزرار المراحل الدراسية */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {stages.map((stage) => (
            <button
              key={stage}
              onClick={() => handleStageChange(stage)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                selectedStage === stage
                  ? "bg-primary text-white shadow-md scale-105"
                  : "bg-white dark:bg-zinc-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-zinc-700 hover:bg-gray-100"
              }`}
            >
              {stage}
            </button>
          ))}
        </div>

        {/* أزرار الصفوف الدراسية */}
        {grades.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {grades.map((grade) => (
              <button
                key={grade}
                onClick={() => setSelectedGrade(grade)}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  selectedGrade === grade
                    ? "bg-secondary text-white font-bold"
                    : "bg-gray-200 dark:bg-zinc-800 text-gray-600 dark:text-gray-300 hover:bg-gray-300"
                }`}
              >
                {grade}
              </button>
            ))}
          </div>
        )}

        {/* عرض الجروبات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentGroups.map((group, index) => (
            <a
              key={index}
              href={group.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-white dark:bg-zinc-800 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-zinc-700 flex items-center justify-between group"
            >
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-100 group-hover:text-primary transition-colors">
                  {group.name}
                </h3>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {group.students} طالب
                </span>
              </div>
              <span className="text-xs uppercase px-3 py-1 rounded-md font-bold text-white bg-emerald-600">
                {group.type}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// 3️⃣ التصدير كـ default ليطابق ملف Index.tsx
export default GroupsSection;