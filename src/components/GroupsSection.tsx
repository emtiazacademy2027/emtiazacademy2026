import React, { useState } from "react";
import { MessageCircle, Send, Facebook, MessageSquare, ArrowLeft } from "lucide-react";

// تعريف أنواع المنصات المدعومة
export type PlatformType = "whatsapp" | "facebook" | "telegram" | "messenger";

export interface GroupItem {
  name: string;
  type: PlatformType;
  url: string;
}

// 1️⃣ كائن البيانات
export const groupsByStageAndGrade: Record<
  string,
  Record<string, GroupItem[]>
> = {
  الروضة: {
    الروضة: [
      { name: "جروب واتساب الروضة 1", type: "whatsapp", url: "https://chat.whatsapp.com/HiMU0v7n0ZWG9guRA4QyWP" },
      { name: "جروب واتساب الروضة 2", type: "whatsapp", url: "https://chat.whatsapp.com/JIdC5aXmKjn0gd0MQUVwzW" },
      { name: "مميز الروضة واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/KXuDSSVAJm6HfuJGLUi9Ct" },
      { name: "جروب تليجرام الروضة", type: "telegram", url: "https://t.me/emtiazkg" },
      { name: "جروب فيسبوك الروضة", type: "facebook", url: "https://www.facebook.com/share/Y9TUvoErcG9nDbYR/?mibextid=A7sQZp" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
  },
  الابتدائية: {
    "الصف الأول": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/FJLQw9osTvcCS6u7emQPT8?s=cl&p=a&ilr=0&amv=3" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/L98OUe9A2XrCn7B1dgg3LV?s=cl&p=a&ilr=0&amv=3" },
      { name: "جروب واتس ٱب الماميز", type: "whatsapp", url: "https://chat.whatsapp.com/GhOl7zTGAqXIRCHq0rteZg?s=cl&p=a&ilr=4" },
      { name: "جروب تليجرام الأول الابتدائي", type: "telegram", url: "https://t.me/emtiazg1" },
      { name: "جروب فيسبوك الأول الابتدائي", type: "facebook", url: "https://www.facebook.com/share/g/1C9YqnsC1g/" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
    "الصف الثاني": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/JIekb0ATTP401Ab2txaamB" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/KPBVzisMeqVExLYnqOAcvK" },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/BYwvAdRA5UE1UwhnFFMSf9" },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/B7oj8azz7Kj1mQ753TQVDa?mode=ems_copy_t" },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/HUmsFkofvqP4ttSLuyyj3m?s=cl&p=a&ilr=0&amv=3" },
      { name: "مميز الأول والثاني واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/GhOl7zTGAqXIRCHq0rteZg" },
      { name: "جروب تليجرام الثاني", type: "telegram", url: "https://t.me/emtiazg1" },
      { name: "جروب فيسبوك الثاني", type: "facebook", url: "https://www.facebook.com/share/g/18TSMoUaFm/" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
    "الصف الثالث": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/IXUYC2ay1D8027SeFu3QKS" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/J35gbEREiAgKDAyAX51QuU" },
      { name: "مميز الأول والثاني واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/GhOl7zTGAqXIRCHq0rteZg" },
      { name: "جروب تليجرام الثالث", type: "telegram", url: "https://t.me/emtiazg2" },
      { name: "جروب فيسبوك الثالث", type: "facebook", url: "https://www.facebook.com/share/8crM55Uj3g6s6CK8/?mibextid=A7sQZp" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
    "الصف الرابع": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/FQffaP1JDQKEwjk569YRMQ" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/DUsdY0G6k5S31nTWx1qmLP" },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/BY8EheQrSFFBDMYmpCxYmA" },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/Blxf1JbsbL1DmiZvZFnvs0" },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/Ia1nKfIyIjZC4RE6pYjkEv" },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/D7XsEl38h36FVz9ElVLvzy" },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/FRf3NozX2BnFyjtopcVLuZ" },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Gj0odBLex8RIwia7Bwxiyb" },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/Db9vO6eNR7J1GqW4AQcjES?s=cl&p=a&ilr=0&amv=3" },
      { name: "مميز الثالث والرابع واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/D5DOWgP0h8b0gZgAncIzoH" },
      { name: "جروب تليجرام الرابع", type: "telegram", url: "https://t.me/emtiazg3" },
      { name: "جروب فيسبوك الرابع", type: "facebook", url: "https://www.facebook.com/share/BijqdSkZPoFSSqFo/?mibextid=A7sQZp" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
    "الصف الخامس": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/DCsUtju8DFdBXWB930Btbd" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/KSv8SE6hZMx6iOvxWsnSUJ" },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/CJI3YLU7Vhl8EKMexz3z1z" },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/EzpmyI2HuZ7Aj8RILPCFW2" },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/JtdjzOAU7YnCqWdIEuLR2k" },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/CkG9iZSdV0X7ccP8FnFOss" },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/HLDz6UATUz6HdlfR1C8eYv" },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/BmlsUscmfIl2xQCzI6nH4D" },
      { name: "مميز الثالث والرابع واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/D5DOWgP0h8b0gZgAncIzoH" },
      { name: "جروب تليجرام الخامس", type: "telegram", url: "https://t.me/emtiazg4" },
      { name: "جروب فيسبوك الخامس", type: "facebook", url: "https://www.facebook.com/share/GJadN67Ze6tW6std/?mibextid=A7sQZp" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
    "الصف السادس": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/F9YXStq31GI8RFTQaobZ0d" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/Ic7moSIRqSq6DI2uBLYqy7" },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/KDqIyaiWtOo8ggGCT93mK6" },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/HQPswtBzme387vCUU8mwNL" },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/FGZvl3CVUJGIXApkIELU1j" },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/EYgPt3zfMdxGWtMB1iMzxb" },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/HplllB7OgYs6SSsSpaidFM" },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Lob6aG1LBrzHzuKmiRmLYM" },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/JpuHYAXXH0V3yUNcx2ZcLR?mode=ems_copy_t" },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/FG7VmCZ3fIi8OPqR0Ixk1P?mode=ems_copy_t" },
      { name: "مميز الخامس والسادس واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/INJ9L7RXBRm9pNGvi31APb" },
      { name: "جروب تليجرام السادس", type: "telegram", url: "https://t.me/emtiazg5" },
      { name: "جروب فيسبوك السادس", type: "facebook", url: "https://www.facebook.com/share/PmBD6Fb9H5LWaeXG/?mibextid=A7sQZp" },
      { name: "ماسنجر السادس", type: "messenger", url: "https://m.me/ch/AbZlUJ0xnyrgvPr6/?send_source=cm%3Acopy_invite_link" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
  },
  الإعدادية: {
    "الصف الأول": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/Jdq5HVmUm6692XD28NNH28" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/LIn37qN7ePu83ddflzd6zQ" },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/IsDKHUL02utHPTC7oN68vw" },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/K9uWxhrqHchJ6KNCn8AYTT" },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/CjphO82plwtKbHPCp3mtm1" },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/B6m8WrxoTuD14pA1OHre2s" },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/FTGEFQOlFz67UHNLwKCqg5" },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/JuXhcPOGUA16d0iaXg8ZuF" },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/GvkqitiCxlZKwZhcI4uwN3" },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/Jo8U2WoG0221luWleXcS5j?mode=ems_copy_t" },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/I564lr75R44IdhiBYeqOr8?mode=ems_copy_t" },
      { name: "ماميز الخامس والسادس واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/INJ9L7RXBRm9pNGvi31APb" },
      { name: "جروب تليجرام الأول الإعدادي", type: "telegram", url: "https://t.me/emtiazg6" },
      { name: "جروب فيسبوك الأول الإعدادي", type: "facebook", url: "https://www.facebook.com/share/gkeJf4ALfqsZAdir/?mibextid=A7sQZp" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
    "الصف الثاني": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/HmuJiVsSvPXEjCAM3gxMCQ" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/FWUhB0UaVkh7hWSi16Bc4u" },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/Ehi4k9Bcd6pLbzPMA044bw" },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/D2YN7itIGa8HdwAegQ2gkz" },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/FAJzatzclKX1GZwe1PWcJr" },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/GkDNWYylOwHEZpVxXWxPFW" },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/LOPUv3GUBux9U6ZCyQHEuM" },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/EIrz6Ij4rZq0SEJ1NeSlMS" },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/GTDPHbF2gL909jxaXQvBiQ" },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/HQFeXyrnuroDO3bJ1bcxHL" },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/I5SFvlaT2Wb61OCE5H9uS9" },
      { name: "جروب واتساب 12", type: "whatsapp", url: "https://chat.whatsapp.com/HSCJ2tsH3Ub9sHnyh8Kk80" },
      { name: "جروب واتساب 13", type: "whatsapp", url: "https://chat.whatsapp.com/C4ni6Lg958i6Xq1BWNnt30" },
      { name: "جروب واتساب 14", type: "whatsapp", url: "https://chat.whatsapp.com/FCV2uheWS284yn8vrRkcCy" },
      { name: "جروب واتساب 15", type: "whatsapp", url: "https://chat.whatsapp.com/L4QNTbTJMWhIAC8aUZOI0f" },
      { name: "جروب واتساب 16", type: "whatsapp", url: "https://chat.whatsapp.com/LIKbjbmvssx3zXrBghFpvs" },
      { name: "جروب واتساب 17", type: "whatsapp", url: "https://chat.whatsapp.com/EajCaLfHrhQAdbPH1MywYi" },
      { name: "جروب واتساب 18", type: "whatsapp", url: "https://chat.whatsapp.com/EdEglP6TJwH0T5zXhK2yaJ" },
      { name: "جروب واتساب 19", type: "whatsapp", url: "https://chat.whatsapp.com/CVI7KUuUkKa0EMSGFz2aWT?mode=ems_copy_t" },
      { name: "جروب واتساب 20", type: "whatsapp", url: "https://chat.whatsapp.com/JnxVtQRdFRx3Hj68TeiBVJ?mode=ems_copy_t" },
      { name: "جروب واتساب 21", type: "whatsapp", url: "https://chat.whatsapp.com/LXk8Ns7o3EkLJ8xJ4baQCT?mode=ems_copy_t" },
      { name: "جروب واتساب 22", type: "whatsapp", url: "https://chat.whatsapp.com/CqTnknPe9Is4kd23oANwxl?mode=ems_copy_t" },
      { name: "أولياء الأمور إعدادي واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/JMRWpw7lBDCDYtkznE6rtL" },
      { name: "جروب تليجرام الثاني الإعدادي", type: "telegram", url: "https://t.me/emtiazprep1" },
      { name: "جروب فيسبوك الثاني الإعدادي", type: "facebook", url: "https://www.facebook.com/share/e4vNPsAFb4yrtR1X/?mibextid=A7sQZp" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
    "الصف الثالث": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/GXjyJqtJXmC7DYyNLNykoc" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/DR9ETNlcyhp6Pdt2JuKib1" },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/IweOhj3TlCw2pllTPfcp7I" },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/IvFD2uJcbEoBONjZ40g6vF" },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/LXgMjdaJW5b6NIPILjTs8x" },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/I4fawwikeiODgHfSFLXwd0" },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/EUJmq4mSl78GJsUHnQXLMS" },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Fqh9tAZGOPQBT4KXdv4d7B" },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/EXNcsjdIJTb2Dtis7W3XdR" },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/JmDPvdUGY2fBAK6YM9bbKp" },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/ICc2RLBlJot8HbNiseBgLP" },
      { name: "جروب واتساب 12", type: "whatsapp", url: "https://chat.whatsapp.com/GcKoShw0gqX3JiN5jTbVsd?mode=ems_copy_t" },
      { name: "جروب واتساب 13", type: "whatsapp", url: "https://chat.whatsapp.com/D1rJjliHRU888D6D0pjw6j?mode=ems_copy_t" },
      { name: "جروب واتساب 14", type: "whatsapp", url: "https://chat.whatsapp.com/JMRWpw7lBDCDYtkznE6rtL" },
      { name: "جروب واتساب 15", type: "whatsapp", url: "https://chat.whatsapp.com/EPzKfGCwfbkGk3Hf6H22cz?mode=ems_copy_t" },
      { name: "جروب واتساب 16", type: "whatsapp", url: "https://chat.whatsapp.com/EckiDx1yASdBKTL8o3cOjp?mode=ems_copy_t" },
      { name: "جروب تليجرام الثالث الإعدادي", type: "telegram", url: "https://t.me/emtiazprep2" },
      { name: "جروب فيسبوك الثالث الإعدادي", type: "facebook", url: "https://www.facebook.com/groups/755914869307502/?ref=share_group_link&sfnsn=scwspwa&mibextid=KtfwRi" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
  },
  الثانوية: {
    "الصف الأول": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/DfeHGRtwVPR1hnnAFs5Mur" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/Hx8ra040fox06bWXhvC8MK" },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/GQUeh3DRfuY9ixGTyrWgnq" },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/BcLtsxeL1kdEV96fRQDHfx" },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/Fxa2rWlmAAL0CnQZSU6plT" },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/LxEO9i2yhg25M1jWgyNGdZ" },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/GT0dNwCW2vp6xHRmrEbWFf" },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Dg8ccv6WOETF9n1g3w1Y2R" },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/DKLZFnEM3ZTH8cux1sTVec" },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/DKC1zEJiC1OGBtavC76Tel" },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/EMLSv8pBbnc6hiOETx5sTY" },
      { name: "أولياء الأمور إعدادي واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/JMRWpw7lBDCDYtkznE6rtL" },
      { name: "جروب تليجرام الأول الثانوي", type: "telegram", url: "https://t.me/emtiazprep3" },
      { name: "جروب فيسبوك الأول الثانوي", type: "facebook", url: "https://www.facebook.com/share/91v3wsUUqASjhiYw/?mibextid=A7s" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
    "الصف الثاني": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/HYoLxwBhzbnKjEBye3ZqtC" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/GW58ikxLcOu9XVcDRHHaq0" },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/IHx9UoUIylFEjZUFkVD8Zi" },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/DSD7S1qw4lD6lshcCBojVX" },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/FjZqQak0XJy5OfqW5UwI3M" },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/JFisK3QscFD8tlpk4MsBoQ" },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/LGMOECxzw5sKxGK1Qml5Ky" },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Cl3vJkVM1Bo3u8O87A4kBQ" },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/JUIGIsfR1klIXl9BT5af4q" },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/IZYaSI45nZHHyWXWbTYn7h" },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/HETx42znPjL56WBbofxciN" },
      { name: "جروب واتساب 12", type: "whatsapp", url: "https://chat.whatsapp.com/FIcCC7223rnKDxTyg2tEB2?mode=ems_copy_t" },
      { name: "جروب واتساب 13", type: "whatsapp", url: "https://chat.whatsapp.com/K7Y7W4pYiYQKwoBotGJZwj?mode=ems_copy_t" },
      { name: "أولياء الأمور الثانوي واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/ISSUPfU2Aj95qdNdYhGCnp" },
      { name: "جروب تليجرام الثاني الثانوي", type: "telegram", url: "https://t.me/emtiazsecondary1" },
      { name: "جروب فيسبوك الثاني الثانوي", type: "facebook", url: "https://www.facebook.com/share/1jhRLx6hgVkoigWu/?mibextid=A7sQZp" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
    "الصف الثالث": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/CburHIGx7gzHjmOKwuKY8S" },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/KKnWvmhfgx51MlgUziXXRG" },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/EfMv6mf9G1PIqK0f1eGK9s" },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/I02fdIyFxb81MYvYILBKsu" },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/Ka0VxJ03PiXBOrH20Oz2YH" },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/Hmnts7iMp090MhrrWrEile" },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/FlDByweBUA40yqq5oGP2oq" },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/LNgrJ01l5sd2SLOCq2uk9a" },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/H1niZqznXPbCBwqOKcJN8I" },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/B5hPWMOLRo765LgJpWQPRN" },
      { name: "جروب واتساب 11", type: "whatsapp", url: "https://chat.whatsapp.com/GqA0zoF585NFZZJJf33jdW" },
      { name: "جروب واتساب 12", type: "whatsapp", url: "https://chat.whatsapp.com/HbcKxLhy1g96ts9NHVAGI7?mode=ems_copy_t" },
      { name: "جروب واتساب 13", type: "whatsapp", url: "https://chat.whatsapp.com/If5mVwNivOV0TxhrAZmVMy" },
      { name: "أولياء الأمور الثانوي واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/ISSUPfU2Aj95qdNdYhGCnp" },
      { name: "جروب تليجرام الثالث الثانوي", type: "telegram", url: "https://t.me/emtiazsecondary2" },
      { name: "جروب فيسبوك الثالث الثانوي", type: "facebook", url: "https://www.facebook.com/share/dZBn1d8N5Cyp5czY/?mibextid=A7sQZp" },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/" },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4" },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c" },
    ],
  },
};

// إعدادات التصميم، الأيقونات الواضحة، وألوان الأزرار المتباينة
const platformConfig: Record<
  PlatformType,
  {
    name: string;
    iconBg: string;
    iconBorder: string;
    textColor: string;
    btnBg: string;
    btnHover: string;
    icon: React.ReactNode;
  }
> = {
  whatsapp: {
    name: "واتساب",
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconBorder: "border-emerald-500/30",
    textColor: "text-emerald-600 dark:text-emerald-400",
    btnBg: "bg-emerald-600 text-white shadow-emerald-600/20",
    btnHover: "hover:bg-emerald-700",
    icon: <MessageCircle className="w-6 h-6 text-[#25D366] fill-[#25D366]/10 stroke-[2.2]" />,
  },
  facebook: {
    name: "فيسبوك",
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconBorder: "border-blue-500/30",
    textColor: "text-blue-600 dark:text-blue-400",
    btnBg: "bg-blue-600 text-white shadow-blue-600/20",
    btnHover: "hover:bg-blue-700",
    icon: <Facebook className="w-6 h-6 text-[#1877F2] fill-[#1877F2]/10 stroke-[2.2]" />,
  },
  telegram: {
    name: "تليجرام",
    iconBg: "bg-sky-500/10 dark:bg-sky-500/20",
    iconBorder: "border-sky-500/30",
    textColor: "text-sky-600 dark:text-sky-400",
    btnBg: "bg-sky-500 text-white shadow-sky-500/20",
    btnHover: "hover:bg-sky-600",
    icon: <Send className="w-6 h-6 text-[#229ED9] fill-[#229ED9]/10 stroke-[2.2]" />,
  },
  messenger: {
    name: "ماسنجر",
    iconBg: "bg-purple-500/10 dark:bg-purple-500/20",
    iconBorder: "border-purple-500/30",
    textColor: "text-purple-600 dark:text-purple-400",
    btnBg: "bg-purple-600 text-white shadow-purple-600/20",
    btnHover: "hover:bg-purple-700",
    icon: <MessageSquare className="w-6 h-6 text-[#0084FF] fill-[#0084FF]/10 stroke-[2.2]" />,
  },
};

// 2️⃣ مكون React الواجهة التفاعلية
const GroupsSection: React.FC = () => {
  const stages = Object.keys(groupsByStageAndGrade);
  const [selectedStage, setSelectedStage] = useState<string>(stages[0]);

  const grades = Object.keys(groupsByStageAndGrade[selectedStage] || {});
  const [selectedGrade, setSelectedGrade] = useState<string>(grades[0] || "");

  const handleStageChange = (stage: string) => {
    setSelectedStage(stage);
    const availableGrades = Object.keys(groupsByStageAndGrade[stage] || {});
    setSelectedGrade(availableGrades[0] || "");
  };

  const currentGroups =
    groupsByStageAndGrade[selectedStage]?.[selectedGrade] || [];

  return (
    <section className="py-12 bg-gray-50 dark:bg-zinc-900 transition-colors dir-rtl" dir="rtl">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
          مجموعات وجروبات التواصل
        </h2>

        {/* أزرار المراحل الدراسية */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {stages.map((stage) => (
            <button
              key={stage}
              onClick={() => handleStageChange(stage)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-200 ${
                selectedStage === stage
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 scale-105"
                  : "bg-white dark:bg-zinc-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-700"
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
                className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  selectedGrade === grade
                    ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-md"
                    : "bg-white dark:bg-zinc-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-700"
                }`}
              >
                {grade}
              </button>
            ))}
          </div>
        )}

        {/* عرض الكروت بالديزاين الجديد واللوجو البارز */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentGroups.map((group, index) => {
            const config = platformConfig[group.type] || platformConfig.whatsapp;

            return (
              <div
                key={index}
                className="p-4 bg-white dark:bg-zinc-800/90 rounded-2xl shadow-sm hover:shadow-xl border border-gray-200/80 dark:border-zinc-700/80 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-between group"
              >
                {/* الجزء الأيمن: اللوجو واسم الجروب */}
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${config.iconBg} ${config.iconBorder} transition-transform group-hover:scale-110 duration-200`}
                  >
                    {config.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100 leading-snug">
                      {group.name}
                    </h3>
                    <span className={`text-xs font-semibold ${config.textColor}`}>
                      {config.name}
                    </span>
                  </div>
                </div>

                {/* زر الانضمام الواضح والمميز */}
                <a
                  href={group.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 shadow-md flex items-center gap-1.5 shrink-0 ${config.btnBg} ${config.btnHover} active:scale-95`}
                >
                  <span>انضمام</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GroupsSection;