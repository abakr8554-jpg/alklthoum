export type ArticleCategory = 'news' | 'tips' | 'industry' | 'company'

export interface Article {
  id: string
  slug: string
  title: string
  titleAr: string
  excerpt: string
  excerptAr: string
  content: string
  contentAr: string
  coverImage: string
  author: string
  authorAr: string
  category: ArticleCategory
  publishedAt: string
}

export const ARTICLE_CATEGORY_LABELS: Record<
  ArticleCategory,
  { en: string; ar: string }
> = {
  news: { en: 'News', ar: 'أخبار' },
  tips: { en: 'Tips', ar: 'نصائح' },
  industry: { en: 'Industry', ar: 'القطاع' },
  company: { en: 'Company', ar: 'الشركة' },
}

/**
 * Article body format (rendered by app/blog/[slug]/article-client.tsx):
 * blocks are separated by a blank line;
 *   "## Heading"            → section heading
 *   lines starting "• "     → bullet list ("Label: text" bolds the label)
 *   lines starting "| "     → table, first row is the header
 *   "![alt](/path.webp)"    → inline image
 *   anything else           → paragraph
 */
export const articles: Article[] = [
  {
    id: 'art-kalthoum-30-years',
    slug: 'al-kalthoum-30-years-seed-to-harvest',
    title: 'Al Kalthoum Group: 30 Years of Leadership, From Seed to Harvest',
    titleAr: 'مجموعة الكلثوم الزراعية: ثلاثون عامًا من الريادة.. منظومة زراعية متكاملة من البذرة إلى الحصاد',
    excerpt:
      'For more than 30 years, Al Kalthoum has built an integrated agricultural system — seeds, fertilizers, plastics, irrigation and its own farms — with a presence in Egypt, Turkey, Sudan and Lebanon.',
    excerptAr:
      'على مدار أكثر من 30 عامًا، رسّخت الكلثوم مكانتها كواحدة من الكيانات الزراعية الرائدة في مصر والمنطقة، بمنظومة متكاملة تبدأ من البذرة وتنتهي بالحصاد.',
    content: `In modern agriculture, success is never an accident. It is the result of precise integration — starting with a reliable seed, through sound nutrition and advanced infrastructure, to a crop that holds its own in local and international markets. Over more than 30 years of continuous experience, Al Kalthoum has established itself as one of the leading agricultural groups in Egypt and the region, built on authenticity, uncompromising quality and a strategic vision that puts the farmer's interest and the sustainability of their investment first.

## The Al Kalthoum philosophy: a partnership of trust spanning three decades

Al Kalthoum did not build its name as just a supplier of production inputs, but as a true partner to farmers and agricultural investors. Our philosophy rests on one principle: quality starts at the foundation. That is why we select the highest international standards, work with trusted global partners, and offer field-proven solutions that give growers peace of mind and the best economic return at the highest operating efficiency.

## An integrated system serving the farmer from start to harvest

The group covers every link of the agricultural chain under one roof, through integrated industrial, commercial and production arms:

• Al Kalthoum Seeds & Production Inputs: the first gateway to success — high-yielding hybrids and varieties adapted to harsh climates, backed by premium peat moss and nursery supplies for a strong start and healthy roots.
• Diamond Fertilizers: specialised nutrition programmes and high-purity, highly soluble formulations designed for every growth stage, to raise uptake efficiency and maximise crop quality and size.
• Sona Plast & Sona Drip: agricultural plastics and modern irrigation — precision hoses and drippers, greenhouse covers, mulch and solarization film made to the highest technical specifications to withstand the climate, save water and protect crops.
• Al Kalthoum Farms: because we believe in practice before marketing, the group runs its own fruit and vegetable farms to top quality and food-safety standards — a living field laboratory that proves our inputs and supplies competitive markets.

## A regional presence that reflects trust and growth

Al Kalthoum's journey has extended beyond Egypt, building bridges of trust and partnership in strategic regional markets:

• Turkey: through Kayra Tarım, a vital extension of technical and commercial cooperation in one of the region's most important agri-tech markets.
• Sudan: through Shaza, which brings the group's expertise and integrated solutions to the Sudanese agricultural sector.
• Lebanon: through Fresh Fruit, strengthening the group's presence in high-quality fruit and vegetable seeds.

## Why professionals choose Al Kalthoum

| Pillar of excellence | Value for the customer |
| 30 years of heritage | Deep field experience and institutional stability that give long-term confidence. |
| An integrated system | Everything a farm project needs — seeds, peat moss, fertilizers, plastics, irrigation — from one coordinated source. |
| Strict quality standards | Carefully selected and manufactured products for top field performance and fewer losses. |
| Real production experience | Running our own fruit and vegetable farms means we understand growers' challenges first-hand. |
| Regional reach | Branches and sister companies in Egypt, Turkey, Sudan and Lebanon. |

With Al Kalthoum Group, you place thirty years of experience and an integrated system at the heart of your agricultural project. Al Kalthoum — the heritage of yesterday, the quality of today, and the making of tomorrow.`,
    contentAr: `في عالم الزراعة الحديثة، لم يعد النجاح وليد الصدفة، بل هو نتاج تكامل دقيق يبدأ من اختيار البذرة الموثوقة، مرورًا بالتغذية السليمة والبنية التحتية المتطورة، وصولًا إلى منتج زراعي يفرض نفسه في الأسواق المحلية والدولية. وعلى مدار أكثر من 30 عامًا من العراقة والخبرة المتواصلة، رسّخت الكلثوم مكانتها كواحدة من الكيانات الزراعية الرائدة في مصر والمنطقة، مقدمةً نموذجًا فريدًا يقوم على الأصالة، والجودة غير القابلة للمساومة، والرؤية الاستراتيجية التي تضع مصلحة المزارع واستدامة استثماره في المقام الأول.

## فلسفة الكلثوم: شراكة ثقة تمتد لثلاثة عقود

لم تبنِ الكلثوم اسمها بوصفها مجرد مورد لمستلزمات الإنتاج، بل كشريك حقيقي للمزارع والمستثمر الزراعي. تنطلق فلسفتنا من قاعدة راسخة: الجودة تبدأ من الأساس. لذلك، نحرص في كل ما نقدمه على انتقاء أعلى المعايير العالمية، والاعتماد على شركاء دوليين موثوقين، وتقديم حلول عملية مجرّبة ميدانيًا تمنح المزارع الطمأنينة، وتضمن له أعلى عائد اقتصادي بأعلى كفاءة تشغيلية.

## منظومة متكاملة تخدم المزارع من البداية حتى الحصاد

تتميّز مجموعة الكلثوم بقدرتها الاستثنائية على تغطية كافة حلقات العملية الزراعية تحت سقف واحد، عبر ذراع صناعي وتجاري وإنتاجي متكامل يضمن تناغم المدخلات وجودة النتائج:

• الكلثوم للبذور ومستلزمات الإنتاج: البوابة الأولى للنجاح، حيث نقدم نخبة من الهجن والأصناف الزراعية عالية الإنتاجية والمتأقلمة مع الظروف المناخية القاسية، مدعومة بأجود أنواع البيتموس ومستلزمات التشتيل لضمان بداية قوية ونمو جذري سليم.
• دايموند للأسمدة (Diamond Fertilizers): برامج تغذية متخصصة وتركيبات سمادية عالية النقاء والذوبانية، صُممت لتلبية احتياجات النبات في مختلف مراحل نموه، ورفع كفاءة الامتصاص، وتعظيم جودة وحجم المحصول.
• سونابلاست ودريب (Sonaplast & Drip): حلول البلاستيك الزراعي وشبكات الري الحديثة؛ من خراطيم والنقاطات عالية الدقة، إلى أغطية الصوب الزراعية، والملش، وبلاستيك التعقيم الشمسي المصنّع وفق أعلى المواصفات الفنية لتحمل الظروف المناخية وتوفير المياه وحماية المحاصيل.
• مزارع الكلثوم للإنتاج الزراعي: لأننا نؤمن بالتطبيق العملي قبل التسويق، تمتلك المجموعة مزارعها الخاصة المتخصصة في إنتاج الخضر والفاكهة وفق أرقى معايير الجودة والسلامة الغذائية، لتكون مختبرًا ميدانيًا حيًا يثبت كفاءة مدخلاتنا ويقدم منتجات زراعية تليق بالأسواق التنافسية.

## حضور إقليمي يعكس الثقة والتوسع

لم تتوقف مسيرة الكلثوم عند الحدود المحلية، بل امتدت لتشيد جسورًا من الثقة والشراكة في أسواق إقليمية استراتيجية، مما يعزز من خبراتها الدولية ويؤكد قدرتها على تلبية مختلف المتطلبات الزراعية والبيئية:

• تركيا: من خلال كايرا تاريم (Kayra Tarım)، التي تمثل امتدادًا حيويًا للتعاون الفني والتجاري في واحد من أهم أسواق التكنولوجيا الزراعية في المنطقة.
• السودان: عبر شركة شذى (Shaza) التي تنقل خبرات المجموعة وحلولها الزراعية المتكاملة لخدمة القطاع الزراعي في السوق السوداني.
• لبنان: من خلال فريش فروت (Fresh Fruit)، بما يعزز حضور المجموعة في مجال بذور الفاكهة والخضر ذات الجودة العالية.

## لماذا يختار المحترفون مجموعة الكلثوم؟

| ركيزة التميز | القيمة التي يحصل عليها العميل |
| عراقة 30 عامًا | خبرة ميدانية عميقة واستقرار مؤسسي يمنح العميل ثقة وأمانًا طويل الأمد. |
| تكامل المنظومة | كل ما يحتاجه المشروع الزراعي (بذور، بيتموس، أسمدة، بلاستيك، شبكات ري) من مصدر واحد متناغم. |
| معايير جودة صارمة | منتجات مختارة ومصنّعة بدقة عالية لضمان أعلى أداء في الحقل وتقليل الفواقد. |
| خبرة إنتاجية حقيقية | إدارة مزارع خضر وفاكهة فعلية تجعلنا نفهم تحديات المزارع من قلب الميدان. |
| انتشار إقليمي | شبكة فروع وشركات شقيقة في مصر وتركيا والسودان ولبنان تعكس قوة الكيان وموثوقيته. |

مع مجموعة الكلثوم، تضع خبرة ثلاثين عامًا ومنظومة متكاملة في قلب مشروعك الزراعي، لترتقي بإنتاجك وتمنح أرضك أفضل ما تستحق. الكلثوم.. عراقة الأمس، جودة اليوم، وصناعة المستقبل.`,
    coverImage: '/images/hero-headquarters.webp',
    author: 'Al Kalthoum Group',
    authorAr: 'مجموعة الكلثوم',
    category: 'company',
    publishedAt: '2026-12-06T09:00:00.000Z',
  },
  {
    id: 'art-soil-solarization',
    slug: 'soil-solarization-guide',
    title: 'Soil Solarization: Turning the Sun’s Heat Into Your Crop’s Strongest Defence',
    titleAr: 'التعقيم الشمسي للتربة: كيف تحوّل حرارة الشمس إلى أقوى خط دفاع لحماية محصولك؟',
    excerpt:
      'A practical guide to soil solarization: how it works, which pests and diseases it reduces, its effect on yield, step-by-step application, and why the right film matters.',
    excerptAr:
      'دليل إرشادي عملي للتعقيم الشمسي: كيف يعمل علميًا، والآفات التي يقللها، وأثره على الإنتاج، وخطوات تطبيقه، ولماذا يرتبط نجاحه بنوع البلاستيك.',
    content: `Every season, many growers start with high hopes, then are surprised by scattered yellow patches or sudden wilting despite regular irrigation and fertilization. In most cases the problem is not the seed or a lack of fertilizer, but pests hidden below the soil surface: root-knot nematodes, root-rot and wilt fungi (such as Fusarium and Rhizoctonia), and weed seeds that build up season after season.

With the rising cost of specialised pesticides and tighter restrictions on highly toxic chemicals, soil solarization stands out as a scientific, practical option that uses the sun's heat to disinfect the soil and restore its biological balance.

## What is soil solarization and how does it work?

Solarization is a hydro-thermal treatment that raises the temperature of the active root layer (usually 15–30 cm) to levels that weaken or kill many pathogens and pests, by covering moist soil with tightly sealed clear plastic during the hottest summer months.

• Local greenhouse effect: clear film lets short-wave sunlight into the soil and limits the escape of long-wave heat, raising soil temperature to roughly 45–55 °C in suitable summer conditions.
• Moisture multiplies the heat: water in the soil pores improves heat transfer and makes fungi, larvae and weed seeds far more sensitive to heat than in dry soil.
• A better balance than broad-spectrum fumigants: some beneficial microorganisms tolerate the heat or recolonise faster than many pathogens, helping the soil stabilise before planting.

![Clear solarization film laid over a prepared field](/images/blog/soil-solarization.webp)

## Problems solarization helps reduce

• Soil fungi and root rots: lowers populations of pathogens linked to root rot and wilt, such as Fusarium, Rhizoctonia and Pythium.
• Nematodes: reduces nematode larvae and eggs in the upper soil layer, protecting the fine roots that absorb water and nutrients.
• Weeds and weed seeds: limits germination of many annual weeds and some parasitic or persistent weeds in the surface layer.
• Nutrient availability: heat and moisture speed up the breakdown of organic matter, improving the availability of some nutrients early in the season.

## Effect on yield and crop quality

• Higher total yield per square metre or feddan: roots growing in soil relatively free of nematodes, root rot and weed competition absorb more water and nutrients, giving stronger growth, more fruit set and higher output.
• Uniform growth and faster establishment: plants start more evenly with fewer gaps from early seedling losses, making irrigation and fertilization easier to manage.
• Better fruit quality and market value: less root and disease stress means more consistent size, shape and colour, and less waste.
• Lower rescue costs: reducing disease pressure from the start cuts the need for expensive emergency treatments at peak growth, keeping margins more stable.

## Step-by-step application

• Prepare and level the land: remove previous crop residues, plough, fine and level the soil so clods or sharp edges don't tear the film or leave air pockets.
• Add planned fertilizers before covering: well-composted organic matter and recommended base fertilizers can be applied before laying the film so they are treated too.
• Irrigate heavily before covering: wet the soil to about 50–60 cm — dry soil does not conduct heat efficiently.
• Lay the film and seal the edges: once the surface is dry enough to work (usually 24–48 hours), lay the film as close to the soil as possible and bury the edges in trenches to stop heat and moisture escaping.
• Covering period: leave the soil covered for 4–6 weeks during peak summer heat.
• Remove and plant without deep tillage: after the period, remove the film and plant, avoiding deep ploughing that would bring untreated soil up into the root zone.

## Why success depends on the right film

Solarization often underperforms because of films not designed for it — thin, untreated or randomly recycled plastic that tears early in the sun, loses heat at night, or collects large condensation droplets that block light. Choosing an engineered solarization film built for harsh field conditions is what turns the sun's heat into real results below ground:

| Technical specification | Practical benefit in the field |
| Virgin materials with UV stabilisation | Prevents wear and cracking throughout 4–6 weeks of direct sun. |
| High light transmission and IR heat retention | Lets maximum sunlight in by day and reduces heat loss at night. |
| Flexibility and tear resistance | Withstands stretching during laying, edge burial and wind. |
| Range of widths and thicknesses | Fits open fields, beds and greenhouses with minimal waste. |

## Sona Plast: manufacturing expertise in the service of your soil

At Sona Plast, we believe a grower's success starts with understanding the soil and choosing the right tool for the highest efficiency with the least effort. That is why we develop agricultural plastics — led by our solarization film — to precise manufacturing standards that combine virgin raw materials, advanced thermal additives and the field flexibility growers feel during laying and installation.

With a carefully engineered Sona Plast solarization cover, you don't just cover the ground — you secure stable, uniform heat retention that makes the most of natural solar energy, gives your crop a healthy, strong start, and protects your investment and your land season after season.`,
    contentAr: `في كل موسم زراعي، يبدأ كثير من المزارعين موسمهم بتفاؤل كبير، ثم يفاجأون بظهور بقع صفراء متفرقة، أو ذبول مفاجئ للنباتات رغم انتظام الري والتسميد. في أغلب هذه الحالات، لا تكون المشكلة في التقاوي أو قلة السماد، بل في آفات كامنة تحت سطح التربة مثل: نيماتودا تعقد الجذور، فطريات أعفان الجذور والذبول (مثل الفيوزاريوم والريزوكتونيا)، وبذور الحشائش الضارة التي تتراكم من موسم لآخر.

ومع ارتفاع أسعار المبيدات المتخصصة وتشديد القيود على المركبات الكيميائية عالية السمية، يبرز التعقيم الشمسي للتربة (Soil Solarization) كخيار علمي وعملي يعتمد على تسخير حرارة الشمس لتطهير التربة واستعادة توازنها الحيوي.

## ما هو التعقيم الشمسي للتربة وكيف يعمل علمياً؟

التعقيم الشمسي هو معالجة حرارية-مائية للتربة تعتمد على رفع درجة حرارة الطبقة السطحية والنشطة للجذور (غالباً من 15 إلى 30 سم) إلى مستويات تضعف أو تقضي على كثير من مسببات الأمراض والآفات، وذلك عبر تغطية تربة رطبة بشرائح بلاستيكية شفافة محكمة خلال أشهر الصيف الحارة.

• الاحتباس الحراري الموضعي: يمرر البلاستيك الشفاف أشعة الشمس قصيرة الموجة إلى التربة، ويحد من فقدان الحرارة طويلة الموجة المنعكسة، مما يرفع حرارة التربة إلى نطاق يتراوح غالباً بين 45° و55° مئوية تحت ظروف الصيف المناسبة.
• تضاعف أثر الحرارة بوجود الرطوبة: وجود الماء داخل مسام التربة يرفع من كفاءة انتقال الحرارة ويزيد من حساسية الفطريات، اليرقات، وبذور الحشائش للحرارة مقارنة بالتربة الجافة.
• الحفاظ على توازن أفضل مقارنة بالمعقمات الشاملة: تميل بعض الكائنات المجهرية النافعة إلى تحمل درجات الحرارة أو إعادة الانتشار بعد انتهاء المعالجة بشكل أسرع من بعض المسببات المرضية، مما يساعد على استقرار التربة قبل الزراعة.

![بلاستيك التعقيم الشمسي الشفاف مفرود على أرض مجهزة](/images/blog/soil-solarization.webp)

## المشاكل الزراعية التي يساعد التعقيم الشمسي على تقليلها

تطبيق التعقيم الشمسي بالطريقة الصحيحة يدعم خطة وقاية المحصول في مواجهة عدة تحديات شائعة:

• فطريات التربة وأعفان الجذور: يساعد على خفض أعداد المسببات الفطرية المرتبطة بأعفان الجذور والذبول مثل Fusarium وRhizoctonia وPythium.
• النيماتودا: يقلل من أعداد يرقات وبيض النيماتودا في الطبقة العليا للتربة، مما يحمي الشعيرات الجذرية المسؤولة عن امتصاص الماء والعناصر.
• الحشائش وبذورها: يحد من إنبات كثير من بذور الحشائش الحولية وبعض الحشائش المتطفلة أو العنيدة في الطبقة السطحية.
• تيسير بعض العناصر الغذائية: تسرّع الحرارة والرطوبة من نشاط التحلل الحيوي للمادة العضوية، مما ينعكس إيجاباً على جاهزية بعض العناصر الغذائية في بداية الموسم.

## تأثير التعقيم الشمسي على الإنتاج وجودة المحصول

لا يقتصر دور التعقيم الشمسي على حماية التربة فحسب، بل ينعكس بشكل مباشر على الإنتاجية الكمية والنوعية للمحصول، ومن أبرز مظاهره:

• زيادة إجمالي المحصول ورفع كفاءة المتر أو الفدان: عندما تنمو الجذور في بيئة خالية نسبياً من النيماتودا وأعفان الجذور ومنافسة الحشائش، يرتفع معدل امتصاص الماء والغذاء، ما ينعكس على قوة النمو الخضري وزيادة حجم العقد وكمية الإنتاج.
• تجانس النمو وسرعة التأسيس: تمنح التربة المعقمة النباتات انطلاقة أكثر انتظاماً وتقليل الفجوات الناتجة عن موت الشتلات المبكر، وهو ما يسهّل إدارة الري والتسميد ويجعل المحصول أقرب إلى التجانس عند الجمع.
• تحسين جودة الثمار وقيمتها التسويقية: تقليل الإجهاد الجذري والمرضي يساعد الثمار على الوصول إلى حجم وشكل ولون أكثر اتساقاً، مما يرفع من قابليتها للتسويق ويقلل نسبة الفاقد.
• خفض تكاليف الإنقاذ والتدخلات المتأخرة: تقليل الضغط المرضي منذ البداية يحد من الحاجة إلى معالجات إسعافية مكلفة أثناء ذروة النمو أو الإثمار، فيحافظ المزارع على هامش ربح أكثر استقراراً.

## خطوات تطبيق التعقيم الشمسي خطوة بخطوة

لتحقيق نتيجة ملموسة في الحقل أو الصوبة الزراعية، يُنصح بالالتزام بالخطوات التالية:

• تجهيز وتسوية الأرض: إزالة بقايا المحصول السابق، وحرث التربة وتنعيمها وتسويتها جيداً حتى لا تسبب الكتل الصلبة أو الحواف الحادة تمزق البلاستيك أو فراغات هوائية.
• إضافة الأسمدة المقررة قبل التغطية: يمكن إضافة السماد العضوي المتحلل جيداً والأسمدة الأساسية الموصى بها قبل فرد الغطاء للمساعدة في معالجتها أيضاً.
• الري الغزير قبل التغطية: ري الأرض جيداً لتصل الرطوبة إلى عمق مناسب (حوالي 50–60 سم)؛ فالتربة الجافة لا تنقل الحرارة بكفاءة.
• فرد البلاستيك وتثبيت الأطراف: بعد جفاف سطح التربة بدرجة تسمح بالحركة دون غرز أو إتلاف للتربة (غالباً خلال 24 إلى 48 ساعة حسب طبيعة الأرض)، يُفرد البلاستيك ملاصقاً للتربة قدر الإمكان وتُدفن أطرافه في خنادق وتُغطى بالتراب لمنع تسرب الحرارة والرطوبة.
• فترة التغطية: تُترك التربة مغطاة عادة لمدة 4 إلى 6 أسابيع خلال ذروة حرارة الصيف.
• رفع الغطاء والزراعة دون قلب عميق: بعد انتهاء المدة، يُزال البلاستيك وتُزرع الشتلات أو البذور مع تجنب الحرث العميق الذي قد يرفع تربة غير معالجة من الأسفل إلى منطقة الجذور.

## لماذا يرتبط نجاح التعقيم بنوع البلاستيك الزراعي؟

كثيراً ما يتراجع أداء التعقيم الشمسي بسبب استخدام أغطية بلاستيكية غير مخصصة للتعقيم، مثل البلاستيك الرقيق غير المعالج أو المعاد تدويره بشكل عشوائي، إذ قد يتمزق مبكراً تحت الشمس، أو يفقد حرارته ليلاً، أو تتجمع عليه قطرات تكثف كبيرة تعيق نفاذ الضوء.

لذلك فإن اختيار بلاستيك تعقيم زراعي هندسي صُمم خصيصاً لتحمل ظروف الحقل القاسية هو العامل الحاسم في تحويل حرارة الشمس إلى نتيجة حقيقية تحت التربة:

| المواصفة الفنية | الفائدة العملية في الحقل |
| خامات بكر معالجة ضد الأشعة فوق البنفسجية (UV) | تمنع التآكل والتشقق طوال فترة التعقيم (4–6 أسابيع) تحت الشمس المباشرة. |
| نفاذية ضوئية عالية واحتباس حراري (IR) | تسمح بمرور أقصى قدر من أشعة الشمس نهاراً وتقلل فقدان الحرارة ليلاً. |
| مرونة ومقاومة للشد والتمزق | تتحمل الشد أثناء الفرد وتثبيت الأطراف بالتراب ومقاومة الرياح. |
| مقاسات وأسماك متنوعة | تناسب المساحات المفتوحة، المصاطب، والصوبات الزراعية بأقل نسبة هدر. |

## Sona Plast: خبرة تصنيعية تضع العلم في خدمة أرضك

في Sona Plast، نؤمن أن نجاح المزارع يبدأ من فهمه الدقيق لطبيعة تربته واختياره للأداة الصحيحة التي تمنحه أعلى كفاءة بأقل مجهود. لذلك نطوّر حلول البلاستيك الزراعي — وفي مقدمتها بلاستيك التعقيم الشمسي — وفق معايير تصنيع دقيقة تجمع بين نقاء الخامات البكر، والإضافات الحرارية المتطورة، والمرونة الميدانية التي يلمسها المزارع أثناء الفرد والتركيب.

عندما تعتمد على غطاء تعقيم مصمم بعناية هندسية من Sona Plast، فأنت لا تكتفي بتغطية الأرض، بل تضمن احتباساً حرارياً مستقراً ومتجانساً يحقق لك أقصى استفادة من الطاقة الشمسية الطبيعية، ويمنح محصولك بداية صحية وقوية تعزز جودة الإنتاج، وتحمي استثمارك الزراعي وتدعم استدامة أرضك موسماً بعد آخر.`,
    coverImage: '/images/blog/soil-solarization.webp',
    author: 'Sona Plast',
    authorAr: 'سونا بلاست',
    category: 'tips',
    publishedAt: '2026-12-04T09:00:00.000Z',
  },
  {
    id: 'art-aziza-f1',
    slug: 'aziza-f1-tomato',
    title: 'Aziza F1 by Al Kalthoum: Queen of Heat Set and Jewel of the Summer Varieties',
    titleAr: 'عزيزة F1 من الكلثوم: سيدة العقد الحراري ودُرة تاج الأصناف الصيفية',
    excerpt:
      'Aziza F1 keeps setting fruit through the hottest weeks of summer, thrives in saline soils, and delivers a firm, glossy fruit that commands the highest summer prices.',
    excerptAr:
      'هجين طماطم يواصل العقد بكفاءة في أشد فترات الحرارة، ينجح في الأراضي الملحية، ويقدم ثمرة لامعة صلبة تحقق أعلى سعر في الأسواق الصيفية.',
    content: `When summer bites and fields become a harsh test of a plant's ability to survive, growers need more than a variety that "copes" — they need one that leads the fight and wins it in the field. Aziza F1 from Al Kalthoum writes a new chapter in tomato growing: not a passing addition to the variety list, but the queen of heat set, the jewel of the summer varieties, and a hybrid clearly ahead of its competitors in the Egyptian market.

![Aziza F1 tomatoes](/images/blog/aziza-f1.webp)

## 1. Engineered to survive peak summer

The real value of a summer tomato is measured at the breaking point where most hybrids stumble: fruit set under high heat. This is where Aziza F1 becomes the benchmark for stability and yield:

• Unmatched heat set: Aziza F1 is built to keep setting fruit efficiently through the hottest periods, clearly outperforming traditional summer varieties whose set drops or stops during heatwaves.
• A spreading canopy that shields the fruit: a very vigorous, wide and balanced plant covers the fruit tightly, protecting it naturally from scorching sun and keeping the plant vital through late harvests.
• Resilience against stress and pests: the variety combines strong tolerance of harsh climates with high resistance to nematodes, diseases and viruses, reducing field losses and protecting the investment.

## 2. Flexibility beyond soil and season

A variety's real success shows when it adapts to the grower's reality rather than imposing impossible conditions:

• Friend of every soil: thanks to its vigour and spread, Aziza F1 succeeds in all soil types, including saline soils and difficult conditions that challenge many other varieties.
• Three-season flexibility: suitable for the spring, summer and early autumn plantings, giving stable planning and a spread of production windows.

## 3. A market fruit that stands out

In markets and auctions, fruit quality is judged by its presence and shelf life. Aziza F1 offers a fruit fundamentally different from the usual heat-set varieties in Egypt:

• Eye-catching colour and gloss: rich colour and striking shine give the box instant presence among the competition.
• Exceptional firmness and shape: high firmness for handling and transport, with a distinctive shape that appeals to traders and consumers.
• Highest price, best return: this combination of shape, gloss, firmness and summer timing makes Aziza F1 the choice that achieves the highest market prices among summer varieties.

## Variety profile: Aziza F1

| Aspect | What sets Aziza F1 apart |
| Position | Queen of heat set and jewel of Al Kalthoum's summer varieties |
| Plant habit | Very vigorous, spreading plant with excellent fruit cover |
| Tolerance | Heat, nematodes and diseases; suitable for saline soils |
| Planting seasons | Spring, summer and early autumn |
| Market advantage | Colour, gloss, firmness and distinctive shape, with the highest summer market price |

Aziza F1 is not just a seed you plant — it is a strategic decision that puts your farm at the front of the season, where strong heat set meets the fruit the market wants at the highest price, under the Al Kalthoum name.`,
    contentAr: `عندما تشتد وطأة الصيف وتتحول الحقول إلى اختبار قاسٍ لقدرة النبات على البقاء، لا يعود المزارع بحاجة إلى مجرد "صنف يتحمّل"، بل إلى صنف يقود المعركة ويكسبها من قلب الميدان. هنا تبرز عزيزة F1 من الكلثوم لتكتب فصلًا جديدًا في زراعة الطماطم؛ ليست كإضافة عابرة إلى قائمة الأصناف، بل بوصفها سيدة العقد الحراري ودرة تاج الأصناف الصيفية، والهجين الذي يتقدم بمسافات واضحة على منافسيه في قلب السوق المصري.

![طماطم عزيزة F1](/images/blog/aziza-f1.webp)

## أولاً: هندسة البقاء في ذروة الصيف

تُقاس قيمة أصناف الطماطم الصيفية الحقيقية عند نقطة الانكسار التي تتعثر عندها معظم الهجن: العقد تحت الحرارة العالية. وهنا تتجلى شخصية عزيزة F1 كمرجع يُحتذى به في الثبات والإنتاج:

• عقد حراري لا يُجارى: صُممت عزيزة F1 لتواصل العقد بكفاءة عالية حتى في أشد فترات الحرارة، متفوقة بوضوح على الأصناف الصيفية التقليدية التي يتراجع عقدها أو ينقطع مع موجات الحر.
• مجموع خضري مفترش ودرع حماية: يتميز النبات بقوة فائقة وافتراش واسع ومتوازن يغطي الثمار بإحكام، ليمنحها حماية طبيعية من أشعة الشمس الحارقة ويحافظ على استقرار حيوية النبات حتى مراحل الحصاد المتقدمة.
• حصانة ضد الإجهادات والآفات: يجمع الصنف بين التحمل القوي للظروف المناخية القاسية والقدرة العالية على مواجهة النيماتودا والأمراض والفيروسات، مما يقلل من فواقد الحقل ويحمي الاستثمار الزراعي من التدهور المفاجئ.

## ثانياً: مرونة تتجاوز حدود التربة والعروات

النجاح الحقيقي للصنف الزراعي يظهر عندما يتكيّف مع واقع المزارع لا أن يفرض عليه شروطًا مستحيلة:

• صديق كافة الأراضي: بفضل قوته النباتية وافتراشه المميز، ينجح هجين عزيزة F1 في مختلف أنواع الأراضي الزراعية، بما في ذلك الأراضي الملحية والظروف الصعبة التي تُربك كثيرًا من الأصناف الأخرى.
• مرونة ثلاثية المواسم: يتيح الصنف للمزارع مرونة عملية واسعة عبر ملاءمته للزراعة في العروة الربيعية، والعروة الصيفية، والعروة الخريفية المبكرة، ليمنحك استقرارًا في التخطيط وتنوعًا في مواسم الإنتاج.

## ثالثاً: ثمرة تسويقية تفرض حضورها في السوق

في الأسواق والمزادات، لا تُقاس جودة الثمرة بالكلام، بل بحضورها البصري وقدرتها على البقاء والصمود. وتقدم عزيزة F1 ثمرة تسويقية تختلف جذريًا عن أصناف العقد الحراري المعتادة في مصر:

• لون ولمعان يلفتان الأنظار: تتمتع الثمار بلون غني ولمعان لافت يمنح الصندوق حضورًا فوريًا يميزه وسط المعروض.
• صلابة وشكل استثنائي: تجمع الثمار بين الصلابة العالية التي تخدم التداول والنقل، والشكل المميز الذي يرفع جاذبيتها لدى التجار والمستهلكين.
• الأعلى سعرًا والأنسب للعائد: بفضل هذا التكامل بين الشكل، اللمعان، الصلابة، وتوقيت الإنتاج الصيفي، تتصدر عزيزة F1 المشهد كخيار يحقق أعلى سعر في الأسواق مقارنة بالأصناف الصيفية الأخرى، ليترجم الجهد الحقلي إلى عائد اقتصادي مجزٍ.

## بطاقة هوية الصنف: عزيزة F1

| المحور | ما يميز عزيزة F1 |
| المكانة | سيدة العقد الحراري ودرة تاج الأصناف الصيفية من الكلثوم |
| الطبيعة النباتية | نبات قوي جدًا ومفترش يوفّر تغطية ممتازة للثمار |
| التحمل والوقاية | مقاومة وتحمّل للحرارة، النيماتودا، والأمراض، وصالح للأراضي الملحية |
| العروات المناسبة | الربيعي، الصيفي، والخريفي المبكر |
| الميزة التسويقية | لون، لمعان، صلابة، وشكل مختلف مع أعلى سعر في الأسواق الصيفية |

عزيزة F1 ليست مجرد بذرة تزرعها في أرضك، بل هي قرار استراتيجي يضع مزرعتك في مقدمة الموسم؛ حيث يلتقي العقد الحراري القوي مع الثمرة التي يطلبها السوق بأعلى سعر، تحت راية الكلثوم.`,
    coverImage: '/images/blog/aziza-f1.webp',
    author: 'Al Kalthoum Seeds',
    authorAr: 'الكلثوم للبذور',
    category: 'news',
    publishedAt: '2026-12-02T09:00:00.000Z',
  },
  {
    id: 'art-demo-plant',
    slug: 'demo-plant-27-27-27',
    title: 'Demo Plant 27:27:27 — Efficient Crop Nutrition from Diamond Fertilizers',
    titleAr: 'ديمو بلانت 27:27:27… كفاءة في تغذية المحاصيل',
    excerpt:
      'A balanced NPK formulation with multiple nitrogen sources, low salt index, low pH, micronutrients and Diamond Technology additives — for every growth stage.',
    excerptAr:
      'تركيبة متوازنة من شركة ديموند للأسمدة تجمع العناصر الأساسية مع تعدد مصادر النيتروجين، وانخفاض المعامل الملحي والـ pH، والعناصر الصغرى، وتقنية ديموند تكنولوجي.',
    content: `Fertilization efficiency is one of the key factors behind crop growth and quality. The best results require supplying the essential nutrients a plant needs — in the right ratios, from the right sources, and in a form the plant can actually use. That is why balanced, well-designed formulations matter: they combine quality raw materials with diverse nutrient sources to meet the plant's needs and support its growth. Demo Plant 27:27:27 from Diamond Fertilizers belongs to this category, combining the essential nutrients with a set of properties that improve nutrition efficiency.

![Demo Plant 27:27:27 NPK](/images/blog/demo-plant-pack.webp)

## 1. Nutrient composition and the role of each element

The essential nutrients work together inside the plant, each contributing to processes from leaf and root formation to flowering, fruit set and ripening. Demo Plant 27:27:27 combines the essential nutrients the plant needs across its growth stages, for balanced nutrition that supports growth and development.

Nitrogen (N):

• Builds proteins, amino acids and chlorophyll.
• Drives vegetative growth and the formation of leaves and stems.

Phosphorus (P):

• Strengthens root development.
• Stimulates flowering and improves flower formation.
• Plays an important role in seed formation and ripening.

Potassium (K):

• Improves fruit size, quality and market specifications.
• Helps move sugars and nutrients within the plant.
• Increases the plant's tolerance of environmental stress.

Sulphur (S):

• Part of amino acids and proteins.
• Contributes to many vital processes within the plant.
• Helps the plant make better use of other nutrients.

## 2. What makes the Demo Plant 27:27:27 formulation different?

• Multiple nitrogen sources: a continuous supply of nitrogen that supports growth across the different growth stages.
• Low salt index: an important property when choosing fertilizers for crop nutrition programmes, especially given the crop type and growing conditions.
• Low pH: helps limit the precipitation of some nutrients and improves their availability in the fertigation solution, depending on use conditions and irrigation water.
• Micronutrients: a set of essential micronutrients that complete the plant's nutritional needs and support vital growth processes.
• Diamond Technology: special additives that improve nutrient-use efficiency and support plant growth.

## Composition (w/v)

| Element | % |
| Nitrogen (N) | 27 |
| Phosphorus (P₂O₅) | 27 |
| Potassium (K₂O) | 27 |
| Sulphur (S) | 9.70 |

## Use across the growth cycle

Demo Plant 27:27:27 can be used throughout the plant's growth stages, supplying the essential nutrients it needs at each one. Its balanced formulation makes it suitable across the whole crop cycle — from vegetative growth and root development, through flowering and fruit set, to fruit growth and ripening — according to the crop's needs and the fertilization programme followed.

Demo Plant 27:27:27… efficiency in crop nutrition.`,
    contentAr: `تُعد كفاءة التسميد من العوامل الأساسية المؤثرة في نمو المحاصيل وجودة الإنتاج، حيث يتطلب تحقيق أفضل النتائج توفير العناصر الغذائية الأساسية التي يحتاجها النبات، مع مراعاة نسبها ومصادرها ومدى قدرة النبات على الاستفادة منها. ومن هنا تبرز أهمية اختيار الأسمدة ذات التركيبات المتوازنة والمدروسة، التي تجمع بين جودة المواد الخام وتنوع مصادر العناصر الغذائية، بما يلبي احتياجات النبات ويدعم نموه. ويأتي سماد ديمو بلانت 27:27:27 من شركة ديموند للأسمدة ضمن هذه الفئة، بتركيبته التي تجمع بين العناصر الغذائية الأساسية ومجموعة من الخصائص التي تعزز كفاءة التغذية.

![ديمو بلانت 27:27:27](/images/blog/demo-plant-pack.webp)

## أولاً: التركيب الغذائي ودور العناصر في نمو النبات

تؤدي العناصر الغذائية الأساسية وظائف متكاملة داخل النبات، حيث يساهم كل عنصر في مجموعة من العمليات المرتبطة بالنمو والتطور، بدءًا من تكوين الأوراق والجذور، وصولًا إلى التزهير وتكوين الثمار ونضجها. وتكمن أهمية تركيبة ديمو بلانت 27:27:27 في الجمع بين العناصر الغذائية الأساسية التي يحتاجها النبات خلال مراحل نموه المختلفة، بما يوفر تغذية متوازنة تدعم نموه وتطوره.

النيتروجين (N):

• يدخل في تكوين البروتينات والأحماض الأمينية والكلوروفيل.
• يساهم في نمو المجموع الخضري وتكوين الأوراق والسيقان.

الفوسفور (P):

• يساهم في تعزيز نمو المجموع الجذري.
• يساعد في تحفيز التزهير وتحسين تكوين الأزهار.
• يلعب دورًا مهمًا في تكوين البذور ونضجها.

البوتاسيوم (K):

• يساهم في تحسين حجم الثمار وجودتها ومواصفاتها التسويقية.
• يساعد في انتقال السكريات والمواد الغذائية داخل النبات.
• يعزز قدرة النبات على تحمل الإجهادات البيئية.

الكبريت (S):

• يدخل في تكوين الأحماض الأمينية والبروتينات.
• يساهم في العديد من العمليات الحيوية داخل النبات.
• يساعد في تحسين استفادة النبات من العناصر الغذائية.

## ثانيًا: ما الذي يميز تركيبة ديمو بلانت 27:27:27؟

تجمع تركيبة ديمو بلانت 27:27:27 بين العناصر الغذائية الأساسية ومجموعة من الخصائص التي تعزز كفاءة التغذية، وتجعله مناسبًا للاستخدام ضمن برامج تسميد المحاصيل المختلفة. ومن أبرز مميزات التركيبة:

• تعدد مصادر النيتروجين: تحتوي التركيبة على مصادر متعددة للنيتروجين، توفر إمدادًا مستمرًا للنبات باحتياجاته من هذا العنصر، بما يدعم نموه وتطوره خلال مراحل النمو المختلفة.
• انخفاض معامل التأثير الملحي: تتميز التركيبة بانخفاض معامل تأثيرها الملحي، وهي خاصية مهمة عند اختيار الأسمدة المستخدمة في برامج تغذية المحاصيل، خاصة مع مراعاة طبيعة المحصول وظروف الزراعة.
• انخفاض درجة الحموضة (pH): تتميز التركيبة بانخفاض قيمة pH، مما يساعد على الحد من ترسيب بعض العناصر الغذائية وتحسين توافرها في محلول التسميد، وفقًا لظروف الاستخدام وطبيعة مياه الري.
• العناصر الصغرى: تحتوي التركيبة على مجموعة من العناصر الصغرى الأساسية اللازمة لنمو النبات، والتي تساهم في استكمال احتياجاته الغذائية ودعم العمليات الحيوية المرتبطة بنموه وتطوره.
• تقنية ديموند تكنولوجي: تعتمد التركيبة على إضافات خاصة بتقنية ديموند تكنولوجي، التي تساهم في تعزيز كفاءة الاستفادة من العناصر الغذائية ودعم نمو النبات.

## التركيب (w/v)

| العنصر | النسبة % |
| نيتروجين (N) | 27 |
| فوسفور (P₂O₅) | 27 |
| بوتاسيوم (K₂O) | 27 |
| كبريت (S) | 9.70 |

## الاستخدام خلال مراحل نمو النبات

يُستخدم ديمو بلانت 27:27:27 خلال مختلف مراحل نمو النبات، حيث يوفر العناصر الغذائية الأساسية اللازمة لتلبية احتياجاته الغذائية في كل مرحلة. وتتيح تركيبته المتوازنة استخدامه خلال دورة نمو المحصول، بدءًا من النمو الخضري وتطور المجموع الجذري، مرورًا بالتزهير وتكوين الثمار، وصولًا إلى مراحل نمو الثمار ونضجها، وفقًا لاحتياجات المحصول وبرنامج التسميد المتبع.

ديمو بلانت 27:27:27… كفاءة في تغذية المحاصيل.`,
    coverImage: '/images/blog/demo-plant.webp',
    author: 'Diamond for Fertilizers',
    authorAr: 'ديموند للأسمدة',
    category: 'news',
    publishedAt: '2026-11-30T09:00:00.000Z',
  },
]

export function getArticleBySlugStatic(slug: string) {
  return articles.find((a) => a.slug === slug) || null
}

export function formatArticleDate(iso: string, isAr: boolean) {
  const d = new Date(iso)
  return d.toLocaleDateString(isAr ? 'ar-EG' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
