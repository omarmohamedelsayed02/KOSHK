 // Product Database
        const products = {
            vegetables: [
                { id: 1, name: "طماطم", price: 8, originalPrice: 12, image: "🍅", category: "vegetables", description: "طماطم طازجة عالية الجودة", rating: 4.5, reviews: 120, stock: 50, discount: 33, onSale: true },
                { id: 2, name: "خيار", price: 6, image: "🥒", category: "vegetables", description: "خيار طازج ومقرمش", rating: 4.2, reviews: 85, stock: 30 },
                { id: 3, name: "جزر", price: 7, image: "🥕", category: "vegetables", description: "جزر طازج غني بالفيتامينات", rating: 4.7, reviews: 95, stock: 5 },
                { id: 4, name: "بصل", price: 5, image: "🧅", category: "vegetables", description: "بصل أحمر وأبيض طازج", rating: 4.0, reviews: 60, stock: 80 },
                { id: 5, name: "فلفل أخضر", price: 10, image: "🫑", category: "vegetables", description: "فلفل أخضر حلو", rating: 4.3, reviews: 75, stock: 25 },
                { id: 6, name: "باذنجان", price: 9, image: "🍆", category: "vegetables", description: "باذنجان طازج وطري", rating: 4.1, reviews: 55, stock: 40 },
                { id: 7, name: "كوسة", price: 8, image: "🥒", category: "vegetables", description: "كوسة خضراء طازجة", rating: 4.4, reviews: 70, stock: 35 },
                { id: 8, name: "بطاطس", price: 6, image: "🥔", category: "vegetables", description: "بطاطس عالية الجودة", rating: 4.6, reviews: 110, stock: 100 },
                { id: 9, name: "فاصوليا خضراء", price: 12, image: "🫘", category: "vegetables", description: "فاصوليا خضراء طازجة", rating: 4.2, reviews: 45, stock: 20 },
                { id: 10, name: "بازلاء", price: 15, originalPrice: 20, image: "🟢", category: "vegetables", description: "بازلاء خضراء حلوة", rating: 4.5, reviews: 65, stock: 15, discount: 25, onSale: true },
                { id: 11, name: "ملوخية", price: 8, image: "🥬", category: "vegetables", description: "ملوخية ورق طازجة", rating: 4.3, reviews: 40, stock: 25 },
                { id: 12, name: "جرجير", price: 5, image: "🥬", category: "vegetables", description: "جرجير طازج وحار", rating: 4.1, reviews: 35, stock: 30 },
                { id: 13, name: "خس", price: 6, image: "🥬", category: "vegetables", description: "خس أخضر مقرمش", rating: 4.0, reviews: 50, stock: 45 },
                { id: 14, name: "كرنب", price: 7, image: "🥬", category: "vegetables", description: "كرنب أبيض طازج", rating: 4.2, reviews: 30, stock: 35 },
                { id: 15, name: "قرنبيط", price: 10, image: "🥦", category: "vegetables", description: "قرنبيط أبيض طازج", rating: 4.4, reviews: 55, stock: 20 },
                { id: 16, name: "بروكلي", price: 12, image: "🥦", category: "vegetables", description: "بروكلي أخضر مفيد", rating: 4.6, reviews: 80, stock: 18 },
                { id: 17, name: "فجل", price: 4, image: "🔴", category: "vegetables", description: "فجل أحمر حار", rating: 3.9, reviews: 25, stock: 40 },
                { id: 18, name: "لفت", price: 5, image: "🟣", category: "vegetables", description: "لفت بنفسجي طازج", rating: 3.8, reviews: 20, stock: 30 },
                { id: 19, name: "شبت", price: 3, image: "🌿", category: "vegetables", description: "شبت أخضر عطري", rating: 4.1, reviews: 15, stock: 25 },
                { id: 20, name: "بقدونس", price: 3, image: "🌿", category: "vegetables", description: "بقدونس أخضر طازج", rating: 4.3, reviews: 35, stock: 50 },
                { id: 21, name: "كزبرة", price: 3, image: "🌿", category: "vegetables", description: "كزبرة خضراء عطرية", rating: 4.2, reviews: 30, stock: 40 },
                { id: 22, name: "نعناع", price: 4, image: "🌿", category: "vegetables", description: "نعناع أخضر منعش", rating: 4.5, reviews: 45, stock: 35 },
                { id: 23, name: "ريحان", price: 5, image: "🌿", category: "vegetables", description: "ريحان أخضر عطري", rating: 4.4, reviews: 25, stock: 20 },
                { id: 24, name: "سبانخ", price: 8, image: "🥬", category: "vegetables", description: "سبانخ خضراء مفيدة", rating: 4.3, reviews: 60, stock: 30 },
                { id: 25, name: "فلفل ملون", price: 15, image: "🌶️", category: "vegetables", description: "فلفل أحمر وأصفر", rating: 4.6, reviews: 70, stock: 25 },
                { id: 26, name: "ثوم", price: 20, image: "🧄", category: "vegetables", description: "ثوم أبيض طازج", rating: 4.7, reviews: 90, stock: 60 },
                { id: 27, name: "زنجبيل", price: 25, image: "🫚", category: "vegetables", description: "زنجبيل طازج حار", rating: 4.5, reviews: 40, stock: 15 },
                { id: 28, name: "فلفل حار", price: 30, image: "🌶️", category: "vegetables", description: "فلفل حار أحمر", rating: 4.2, reviews: 35, stock: 20 },
                { id: 29, name: "خرشوف", price: 18, image: "🟢", category: "vegetables", description: "خرشوف طازج ولذيذ", rating: 4.1, reviews: 25, stock: 12 },
                { id: 30, name: "كرات", price: 12, image: "🥬", category: "vegetables", description: "كرات أخضر طازج", rating: 4.0, reviews: 30, stock: 25 }
            ],
            fruits: [
                { id: 31, name: "تفاح", price: 15, image: "🍎", category: "fruits", description: "تفاح أحمر حلو ومقرمش", rating: 4.8, reviews: 150, stock: 80 },
                { id: 32, name: "موز", price: 12, image: "🍌", category: "fruits", description: "موز أصفر ناضج", rating: 4.6, reviews: 200, stock: 100 },
                { id: 33, name: "برتقال", price: 10, originalPrice: 15, image: "🍊", category: "fruits", description: "برتقال طازج غني بفيتامين سي", rating: 4.7, reviews: 180, stock: 90, discount: 33, onSale: true },
                { id: 34, name: "عنب", price: 25, image: "🍇", category: "fruits", description: "عنب أحمر وأخضر حلو", rating: 4.5, reviews: 120, stock: 40 },
                { id: 35, name: "فراولة", price: 30, image: "🍓", category: "fruits", description: "فراولة حمراء طازجة", rating: 4.9, reviews: 95, stock: 25 },
                { id: 36, name: "مانجو", price: 20, image: "🥭", category: "fruits", description: "مانجو استوائية حلوة", rating: 4.7, reviews: 110, stock: 35 },
                { id: 37, name: "أناناس", price: 35, image: "🍍", category: "fruits", description: "أناناس استوائي منعش", rating: 4.4, reviews: 75, stock: 20 },
                { id: 38, name: "كيوي", price: 40, image: "🥝", category: "fruits", description: "كيوي أخضر غني بالفيتامينات", rating: 4.3, reviews: 60, stock: 30 },
                { id: 39, name: "خوخ", price: 18, image: "🍑", category: "fruits", description: "خوخ وردي ناعم", rating: 4.2, reviews: 85, stock: 45 },
                { id: 40, name: "مشمش", price: 22, image: "🍑", category: "fruits", description: "مشمش برتقالي حلو", rating: 4.1, reviews: 70, stock: 35 },
                { id: 41, name: "كمثرى", price: 16, image: "🍐", category: "fruits", description: "كمثرى خضراء ناعمة", rating: 4.0, reviews: 55, stock: 40 },
                { id: 42, name: "رمان", price: 25, image: "🍎", category: "fruits", description: "رمان أحمر مفيد", rating: 4.6, reviews: 90, stock: 30 },
                { id: 43, name: "تين", price: 30, image: "🟣", category: "fruits", description: "تين بنفسجي حلو", rating: 4.3, reviews: 45, stock: 20 },
                { id: 44, name: "بطيخ", price: 8, image: "🍉", category: "fruits", description: "بطيخ أحمر منعش", rating: 4.5, reviews: 130, stock: 60 },
                { id: 45, name: "شمام", price: 10, image: "🍈", category: "fruits", description: "شمام أصفر حلو", rating: 4.4, reviews: 100, stock: 50 },
                { id: 46, name: "ليمون", price: 12, image: "🍋", category: "fruits", description: "ليمون أصفر حامض", rating: 4.2, reviews: 80, stock: 70 },
                { id: 47, name: "جريب فروت", price: 18, image: "🍊", category: "fruits", description: "جريب فروت وردي منعش", rating: 4.1, reviews: 50, stock: 25 },
                { id: 48, name: "تمر", price: 35, image: "🟤", category: "fruits", description: "تمر بني حلو ومفيد", rating: 4.8, reviews: 140, stock: 80 },
                { id: 49, name: "جوز هند", price: 25, image: "🥥", category: "fruits", description: "جوز هند استوائي", rating: 4.3, reviews: 65, stock: 15 },
                { id: 50, name: "أفوكادو", price: 45, image: "🥑", category: "fruits", description: "أفوكادو أخضر مفيد", rating: 4.7, reviews: 85, stock: 20 },
                { id: 51, name: "توت", price: 50, image: "🫐", category: "fruits", description: "توت أزرق مضاد للأكسدة", rating: 4.9, reviews: 75, stock: 15 },
                { id: 52, name: "كرز", price: 60, image: "🍒", category: "fruits", description: "كرز أحمر حلو", rating: 4.8, reviews: 60, stock: 10 },
                { id: 53, name: "عنب أحمر", price: 28, image: "🍇", category: "fruits", description: "عنب أحمر حلو", rating: 4.6, reviews: 95, stock: 35 },
                { id: 54, name: "عنب أخضر", price: 26, image: "🍇", category: "fruits", description: "عنب أخضر منعش", rating: 4.5, reviews: 90, stock: 40 },
                { id: 55, name: "يوسفي", price: 14, image: "🍊", category: "fruits", description: "يوسفي صغير حلو", rating: 4.4, reviews: 110, stock: 55 },
                { id: 56, name: "جوافة", price: 12, image: "🟢", category: "fruits", description: "جوافة خضراء عطرية", rating: 4.2, reviews: 70, stock: 45 },
                { id: 57, name: "بلح", price: 20, image: "🟤", category: "fruits", description: "بلح أحمر طازج", rating: 4.3, reviews: 55, stock: 30 },
                { id: 58, name: "تين شوكي", price: 15, image: "🌵", category: "fruits", description: "تين شوكي منعش", rating: 4.0, reviews: 40, stock: 25 },
                { id: 59, name: "قشطة", price: 40, image: "🟢", category: "fruits", description: "قشطة خضراء كريمية", rating: 4.5, reviews: 35, stock: 15 },
                { id: 60, name: "مانجوستين", price: 80, image: "🟣", category: "fruits", description: "مانجوستين استوائية نادرة", rating: 4.7, reviews: 20, stock: 5 }
            ],
            cold: [
                { id: 61, name: "مياه معدنية", price: 5, image: "💧", category: "cold", description: "مياه معدنية طبيعية", rating: 4.3, reviews: 200, stock: 150 },
                { id: 62, name: "كوكاكولا", price: 8, image: "🥤", category: "cold", description: "كوكاكولا مثلجة", rating: 4.5, reviews: 300, stock: 100 },
                { id: 63, name: "بيبسي", price: 8, image: "🥤", category: "cold", description: "بيبسي مثلجة", rating: 4.4, reviews: 250, stock: 90 },
                { id: 64, name: "سفن أب", price: 7, image: "🥤", category: "cold", description: "سفن أب بالليمون", rating: 4.2, reviews: 180, stock: 80 },
                { id: 65, name: "فانتا", price: 7, image: "🥤", category: "cold", description: "فانتا برتقال", rating: 4.1, reviews: 160, stock: 75 },
                { id: 66, name: "عصير برتقال", price: 12, image: "🧃", category: "cold", description: "عصير برتقال طبيعي", rating: 4.6, reviews: 140, stock: 60 },
                { id: 67, name: "عصير تفاح", price: 12, image: "🧃", category: "cold", description: "عصير تفاح طبيعي", rating: 4.5, reviews: 120, stock: 55 },
                { id: 68, name: "عصير مانجو", price: 15, image: "🧃", category: "cold", description: "عصير مانجو استوائي", rating: 4.7, reviews: 100, stock: 40 },
                { id: 69, name: "لبن", price: 10, image: "🥛", category: "cold", description: "لبن طازج كامل الدسم", rating: 4.4, reviews: 180, stock: 70 },
                { id: 70, name: "زبادي", price: 8, image: "🥛", category: "cold", description: "زبادي طبيعي", rating: 4.3, reviews: 150, stock: 80 },
                { id: 71, name: "آيس كريم فانيليا", price: 20, image: "🍦", category: "cold", description: "آيس كريم فانيليا كريمي", rating: 4.8, reviews: 95, stock: 30 },
                { id: 72, name: "آيس كريم شوكولاتة", price: 22, image: "🍦", category: "cold", description: "آيس كريم شوكولاتة غني", rating: 4.9, reviews: 110, stock: 25 },
                { id: 73, name: "آيس كريم فراولة", price: 21, image: "🍦", category: "cold", description: "آيس كريم فراولة طبيعي", rating: 4.7, reviews: 85, stock: 28 },
                { id: 74, name: "مياه غازية", price: 6, image: "🥤", category: "cold", description: "مياه غازية منعشة", rating: 4.1, reviews: 90, stock: 100 },
                { id: 75, name: "عصير ليمون", price: 10, image: "🧃", category: "cold", description: "عصير ليمون طبيعي", rating: 4.2, reviews: 75, stock: 50 },
                { id: 76, name: "شاي مثلج", price: 8, image: "🧊", category: "cold", description: "شاي مثلج بالليمون", rating: 4.0, reviews: 60, stock: 45 },
                { id: 77, name: "قهوة مثلجة", price: 12, image: "☕", category: "cold", description: "قهوة مثلجة بالحليب", rating: 4.3, reviews: 80, stock: 35 },
                { id: 78, name: "عصير جوافة", price: 13, image: "🧃", category: "cold", description: "عصير جوافة طبيعي", rating: 4.4, reviews: 65, stock: 40 },
                { id: 79, name: "عصير عنب", price: 14, image: "🧃", category: "cold", description: "عصير عنب أحمر", rating: 4.5, reviews: 70, stock: 35 },
                { id: 80, name: "مشروب طاقة", price: 18, image: "⚡", category: "cold", description: "مشروب طاقة منشط", rating: 4.1, reviews: 55, stock: 30 },
                { id: 81, name: "ماء جوز هند", price: 25, image: "🥥", category: "cold", description: "ماء جوز هند طبيعي", rating: 4.6, reviews: 45, stock: 20 },
                { id: 82, name: "عصير أناناس", price: 16, image: "🧃", category: "cold", description: "عصير أناناس استوائي", rating: 4.4, reviews: 50, stock: 25 },
                { id: 83, name: "لبن رايب", price: 9, image: "🥛", category: "cold", description: "لبن رايب منعش", rating: 4.2, reviews: 85, stock: 60 },
                { id: 84, name: "عصير طماطم", price: 11, image: "🧃", category: "cold", description: "عصير طماطم طبيعي", rating: 3.9, reviews: 40, stock: 35 },
                { id: 85, name: "مياه بالنكهات", price: 7, image: "💧", category: "cold", description: "مياه بنكهة الفواكه", rating: 4.0, reviews: 70, stock: 80 },
                { id: 86, name: "كابتشينو مثلج", price: 15, image: "☕", category: "cold", description: "كابتشينو مثلج كريمي", rating: 4.5, reviews: 60, stock: 25 },
                { id: 87, name: "عصير كوكتيل", price: 18, image: "🧃", category: "cold", description: "عصير كوكتيل فواكه", rating: 4.6, reviews: 55, stock: 20 },
                { id: 88, name: "مشروب غازي دايت", price: 9, image: "🥤", category: "cold", description: "مشروب غازي خالي السكر", rating: 4.0, reviews: 45, stock: 50 },
                { id: 89, name: "عصير رمان", price: 20, image: "🧃", category: "cold", description: "عصير رمان مضاد للأكسدة", rating: 4.7, reviews: 40, stock: 15 },
                { id: 90, name: "سموثي فواكه", price: 25, image: "🥤", category: "cold", description: "سموثي فواكه مختلطة", rating: 4.8, reviews: 35, stock: 12 }
            ],
            supermarket: [
                { id: 91, name: "أرز", price: 25, image: "🍚", category: "supermarket", description: "أرز أبيض عالي الجودة", rating: 4.5, reviews: 200, stock: 100 },
                { id: 92, name: "سكر", price: 18, image: "🧂", category: "supermarket", description: "سكر أبيض ناعم", rating: 4.3, reviews: 150, stock: 80 },
                { id: 93, name: "ملح", price: 5, image: "🧂", category: "supermarket", description: "ملح طعام نقي", rating: 4.2, reviews: 120, stock: 200 },
                { id: 94, name: "زيت طبخ", price: 35, image: "🫗", category: "supermarket", description: "زيت طبخ نباتي", rating: 4.4, reviews: 180, stock: 60 },
                { id: 95, name: "دقيق", price: 15, image: "🌾", category: "supermarket", description: "دقيق أبيض فاخر", rating: 4.3, reviews: 140, stock: 90 },
                { id: 96, name: "مكرونة", price: 12, image: "🍝", category: "supermarket", description: "مكرونة إيطالية", rating: 4.6, reviews: 160, stock: 120 },
                { id: 97, name: "عدس", price: 20, image: "🫘", category: "supermarket", description: "عدس أحمر وأصفر", rating: 4.4, reviews: 100, stock: 70 },
                { id: 98, name: "فول", price: 18, image: "🫘", category: "supermarket", description: "فول مدمس جاف", rating: 4.2, reviews: 90, stock: 80 },
                { id: 99, name: "حمص", price: 22, image: "🫘", category: "supermarket", description: "حمص حب جاف", rating: 4.3, reviews: 85, stock: 60 },
                { id: 100, name: "شاي", price: 25, image: "🍵", category: "supermarket", description: "شاي أسود فاخر", rating: 4.7, reviews: 220, stock: 150 },
                { id: 101, name: "قهوة", price: 40, image: "☕", category: "supermarket", description: "قهوة عربية أصيلة", rating: 4.8, reviews: 180, stock: 80 },
                { id: 102, name: "بسكويت", price: 15, image: "🍪", category: "supermarket", description: "بسكويت محلى", rating: 4.4, reviews: 130, stock: 100 },
                { id: 103, name: "شوكولاتة", price: 20, image: "🍫", category: "supermarket", description: "شوكولاتة بالحليب", rating: 4.6, reviews: 150, stock: 90 },
                { id: 104, name: "حلوى", price: 10, image: "🍬", category: "supermarket", description: "حلوى ملونة", rating: 4.2, reviews: 80, stock: 120 },
                { id: 105, name: "مربى", price: 18, image: "🍯", category: "supermarket", description: "مربى فراولة طبيعي", rating: 4.5, reviews: 95, stock: 70 },
                { id: 106, name: "عسل", price: 60, image: "🍯", category: "supermarket", description: "عسل نحل طبيعي", rating: 4.9, reviews: 120, stock: 40 },
                { id: 107, name: "زبدة", price: 25, image: "🧈", category: "supermarket", description: "زبدة طبيعية", rating: 4.4, reviews: 110, stock: 60 },
                { id: 108, name: "جبنة", price: 30, image: "🧀", category: "supermarket", description: "جبنة بيضاء طازجة", rating: 4.6, reviews: 140, stock: 50 },
                { id: 109, name: "خبز", price: 3, image: "🍞", category: "supermarket", description: "خبز بلدي طازج", rating: 4.3, reviews: 200, stock: 80 },
                { id: 110, name: "بيض", price: 35, image: "🥚", category: "supermarket", description: "بيض طازج من المزرعة", rating: 4.7, reviews: 180, stock: 100 },
                { id: 111, name: "تونة", price: 15, image: "🐟", category: "supermarket", description: "تونة معلبة", rating: 4.3, reviews: 90, stock: 80 },
                { id: 112, name: "سردين", price: 12, image: "🐟", category: "supermarket", description: "سردين معلب", rating: 4.1, reviews: 70, stock: 90 },
                { id: 113, name: "معجون طماطم", price: 8, image: "🍅", category: "supermarket", description: "معجون طماطم مركز", rating: 4.2, reviews: 100, stock: 120 },
                { id: 114, name: "كاتشب", price: 12, image: "🍅", category: "supermarket", description: "كاتشب طماطم", rating: 4.4, reviews: 85, stock: 70 },
                { id: 115, name: "مايونيز", price: 15, image: "🥄", category: "supermarket", description: "مايونيز كريمي", rating: 4.3, reviews: 75, stock: 60 },
                { id: 116, name: "خل", price: 8, image: "🫗", category: "supermarket", description: "خل أبيض طبيعي", rating: 4.0, reviews: 50, stock: 80 },
                { id: 117, name: "بهارات", price: 20, image: "🌶️", category: "supermarket", description: "خلطة بهارات", rating: 4.5, reviews: 110, stock: 90 },
                { id: 118, name: "كمون", price: 15, image: "🌿", category: "supermarket", description: "كمون مطحون", rating: 4.3, reviews: 65, stock: 70 },
                { id: 119, name: "كركم", price: 18, image: "🟡", category: "supermarket", description: "كركم مطحون", rating: 4.4, reviews: 55, stock: 60 },
                { id: 120, name: "فلفل أسود", price: 25, image: "⚫", category: "supermarket", description: "فلفل أسود مطحون", rating: 4.6, reviews: 80, stock: 50 }
            ],
            poultry: [
                { id: 121, name: "دجاج كامل", price: 80, image: "🐔", category: "poultry", description: "دجاج طازج كامل", rating: 4.5, reviews: 150, stock: 30 },
                { id: 122, name: "صدور دجاج", price: 90, image: "🍗", category: "poultry", description: "صدور دجاج منزوعة العظم", rating: 4.7, reviews: 120, stock: 25 },
                { id: 123, name: "أفخاذ دجاج", price: 70, image: "🍗", category: "poultry", description: "أفخاذ دجاج طازجة", rating: 4.4, reviews: 100, stock: 35 },
                { id: 124, name: "أجنحة دجاج", price: 60, image: "🍗", category: "poultry", description: "أجنحة دجاج للشوي", rating: 4.3, reviews: 90, stock: 40 },
                { id: 125, name: "كبدة دجاج", price: 50, image: "🫀", category: "poultry", description: "كبدة دجاج طازجة", rating: 4.2, reviews: 70, stock: 20 },
                { id: 126, name: "قوانص دجاج", price: 45, image: "🫀", category: "poultry", description: "قوانص دجاج طازجة", rating: 4.1, reviews: 60, stock: 25 },
                { id: 127, name: "فراخ بلدي", price: 120, image: "🐔", category: "poultry", description: "فراخ بلدي طازجة", rating: 4.8, reviews: 80, stock: 15 },
                { id: 128, name: "بط كامل", price: 150, image: "🦆", category: "poultry", description: "بط طازج كامل", rating: 4.6, reviews: 45, stock: 10 },
                { id: 129, name: "أوز", price: 200, image: "🦢", category: "poultry", description: "أوز طازج للمناسبات", rating: 4.4, reviews: 25, stock: 5 },
                { id: 130, name: "ديك رومي", price: 300, image: "🦃", category: "poultry", description: "ديك رومي كامل", rating: 4.7, reviews: 30, stock: 8 },
                { id: 131, name: "حمام", price: 25, image: "🕊️", category: "poultry", description: "حمام طازج للشوي", rating: 4.3, reviews: 55, stock: 20 },
                { id: 132, name: "سمان", price: 15, image: "🐦", category: "poultry", description: "سمان طازج صغير", rating: 4.2, reviews: 40, stock: 30 },
                { id: 133, name: "دجاج مقطع", price: 85, image: "🍗", category: "poultry", description: "دجاج مقطع قطع", rating: 4.5, reviews: 110, stock: 25 },
                { id: 134, name: "دجاج مشوي", price: 100, image: "🍗", category: "poultry", description: "دجاج مشوي جاهز", rating: 4.6, reviews: 95, stock: 15 },
                { id: 135, name: "شاورما دجاج", price: 120, image: "🌯", category: "poultry", description: "شاورما دجاج طازجة", rating: 4.7, reviews: 85, stock: 20 },
                { id: 136, name: "برجر دجاج", price: 80, image: "🍔", category: "poultry", description: "برجر دجاج مجمد", rating: 4.4, reviews: 75, stock: 30 },
                { id: 137, name: "ناجتس دجاج", price: 70, image: "🍗", category: "poultry", description: "ناجتس دجاج مقرمش", rating: 4.5, reviews: 90, stock: 35 },
                { id: 138, name: "سجق دجاج", price: 60, image: "🌭", category: "poultry", description: "سجق دجاج حار", rating: 4.2, reviews: 65, stock: 25 },
                { id: 139, name: "لانشون دجاج", price: 55, image: "🥩", category: "poultry", description: "لانشون دجاج مدخن", rating: 4.3, reviews: 70, stock: 30 },
                { id: 140, name: "بسطرمة دجاج", price: 90, image: "🥩", category: "poultry", description: "بسطرمة دجاج مقددة", rating: 4.4, reviews: 50, stock: 20 },
                { id: 141, name: "رقبة دجاج", price: 40, image: "🍗", category: "poultry", description: "رقبة دجاج للشوربة", rating: 4.0, reviews: 35, stock: 25 },
                { id: 142, name: "ظهر دجاج", price: 35, image: "🍗", category: "poultry", description: "ظهر دجاج للشوربة", rating: 3.9, reviews: 30, stock: 30 },
                { id: 143, name: "دجاج مفروم", price: 75, image: "🥩", category: "poultry", description: "لحم دجاج مفروم", rating: 4.3, reviews: 80, stock: 25 },
                { id: 144, name: "شرائح دجاج", price: 95, image: "🍗", category: "poultry", description: "شرائح دجاج للقلي", rating: 4.5, reviews: 85, stock: 20 },
                { id: 145, name: "دجاج بانيه", price: 85, image: "🍗", category: "poultry", description: "دجاج بانيه مقرمش", rating: 4.6, reviews: 75, stock: 25 },
                { id: 146, name: "كفتة دجاج", price: 80, image: "🍗", category: "poultry", description: "كفتة دجاج للشوي", rating: 4.4, reviews: 60, stock: 30 },
                { id: 147, name: "دجاج تندوري", price: 110, image: "🍗", category: "poultry", description: "دجاج تندوري متبل", rating: 4.7, reviews: 55, stock: 15 },
                { id: 148, name: "دجاج كنتاكي", price: 120, image: "🍗", category: "poultry", description: "دجاج كنتاكي مقرمش", rating: 4.8, reviews: 90, stock: 20 },
                { id: 149, name: "دجاج بالأعشاب", price: 105, image: "🍗", category: "poultry", description: "دجاج متبل بالأعشاب", rating: 4.5, reviews: 45, stock: 18 },
                { id: 150, name: "دجاج محشي", price: 150, image: "🍗", category: "poultry", description: "دجاج محشي أرز", rating: 4.6, reviews: 40, stock: 12 }
            ],
            meat: [
                { id: 151, name: "لحم بقري", price: 200, image: "🥩", category: "meat", description: "لحم بقري طازج", rating: 4.6, reviews: 120, stock: 25 },
                { id: 152, name: "لحم ضاني", price: 250, image: "🥩", category: "meat", description: "لحم ضاني طري", rating: 4.8, reviews: 100, stock: 20 },
                { id: 153, name: "لحم عجل", price: 180, image: "🥩", category: "meat", description: "لحم عجل صغير", rating: 4.5, reviews: 90, stock: 30 },
                { id: 154, name: "كباب", price: 220, image: "🍖", category: "meat", description: "كباب لحم مفروم", rating: 4.7, reviews: 150, stock: 35 },
                { id: 155, name: "كفتة", price: 200, image: "🍖", category: "meat", description: "كفتة لحم للشوي", rating: 4.6, reviews: 140, stock: 40 },
                { id: 156, name: "ستيك", price: 300, image: "🥩", category: "meat", description: "ستيك لحم فاخر", rating: 4.9, reviews: 80, stock: 15 },
                { id: 157, name: "لحم مفروم", price: 180, image: "🥩", category: "meat", description: "لحم مفروم ناعم", rating: 4.4, reviews: 110, stock: 45 },
                { id: 158, name: "ريش ضاني", price: 280, image: "🍖", category: "meat", description: "ريش ضاني للشوي", rating: 4.7, reviews: 70, stock: 20 },
                { id: 159, name: "كتف ضاني", price: 260, image: "🥩", category: "meat", description: "كتف ضاني للطبخ", rating: 4.5, reviews: 60, stock: 18 },
                { id: 160, name: "فخدة ضاني", price: 270, image: "🥩", category: "meat", description: "فخدة ضاني كاملة", rating: 4.6, reviews: 55, stock: 15 },
                { id: 161, name: "كبدة", price: 120, image: "🫀", category: "meat", description: "كبدة طازجة", rating: 4.2, reviews: 85, stock: 30 },
                { id: 162, name: "كلاوي", price: 100, image: "🫀", category: "meat", description: "كلاوي طازجة", rating: 4.0, reviews: 50, stock: 25 },
                { id: 163, name: "قلب", price: 90, image: "❤️", category: "meat", description: "قلب طازج", rating: 3.9, reviews: 40, stock: 20 },
                { id: 164, name: "لسان", price: 150, image: "👅", category: "meat", description: "لسان طازج", rating: 4.1, reviews: 35, stock: 15 },
                { id: 165, name: "مخ", price: 80, image: "🧠", category: "meat", description: "مخ طازج", rating: 3.8, reviews: 25, stock: 12 },
                { id: 166, name: "سجق", price: 160, image: "🌭", category: "meat", description: "سجق لحم حار", rating: 4.4, reviews: 90, stock: 35 },
                { id: 167, name: "لانشون", price: 140, image: "🥩", category: "meat", description: "لانشون لحم مدخن", rating: 4.3, reviews: 80, stock: 40 },
                { id: 168, name: "بسطرمة", price: 200, image: "🥩", category: "meat", description: "بسطرمة مقددة", rating: 4.5, reviews: 70, stock: 25 },
                { id: 169, name: "برجر لحم", price: 180, image: "🍔", category: "meat", description: "برجر لحم مجمد", rating: 4.4, reviews: 100, stock: 50 },
                { id: 170, name: "هوت دوج", price: 120, image: "🌭", category: "meat", description: "هوت دوج لحم", rating: 4.2, reviews: 85, stock: 45 },
                { id: 171, name: "لحم مقدد", price: 220, image: "🥓", category: "meat", description: "لحم مقدد مدخن", rating: 4.6, reviews: 60, stock: 20 },
                { id: 172, name: "شاورما لحم", price: 240, image: "🌯", category: "meat", description: "شاورما لحم طازجة", rating: 4.7, reviews: 95, stock: 25 },
                { id: 173, name: "روست بيف", price: 280, image: "🥩", category: "meat", description: "روست بيف مطبوخ", rating: 4.8, reviews: 45, stock: 15 },
                { id: 174, name: "لحم مشوي", price: 250, image: "🍖", category: "meat", description: "لحم مشوي جاهز", rating: 4.5, reviews: 55, stock: 20 },
                { id: 175, name: "لحم مسلوق", price: 230, image: "🥩", category: "meat", description: "لحم مسلوق طري", rating: 4.3, reviews: 40, stock: 18 },
                { id: 176, name: "عظام للشوربة", price: 50, image: "🦴", category: "meat", description: "عظام لحم للشوربة", rating: 4.1, reviews: 65, stock: 30 },
                { id: 177, name: "لحم للطبخ", price: 190, image: "🥩", category: "meat", description: "لحم مقطع للطبخ", rating: 4.4, reviews: 75, stock: 35 },
                { id: 178, name: "لحم للشوي", price: 210, image: "🍖", category: "meat", description: "لحم مقطع للشوي", rating: 4.6, reviews: 80, stock: 30 },
                { id: 179, name: "فيليه لحم", price: 320, image: "🥩", category: "meat", description: "فيليه لحم فاخر", rating: 4.9, reviews: 35, stock: 10 },
                { id: 180, name: "لحم مدخن", price: 260, image: "🥩", category: "meat", description: "لحم مدخن بالخشب", rating: 4.7, reviews: 30, stock: 12 }
            ],
            household: [
                { id: 181, name: "صابون غسيل", price: 15, image: "🧼", category: "household", description: "صابون غسيل الملابس", rating: 4.3, reviews: 150, stock: 100 },
                { id: 182, name: "شامبو", price: 25, image: "🧴", category: "household", description: "شامبو للشعر", rating: 4.5, reviews: 120, stock: 80 },
                { id: 183, name: "معجون أسنان", price: 18, image: "🦷", category: "household", description: "معجون أسنان بالفلورايد", rating: 4.4, reviews: 200, stock: 150 },
                { id: 184, name: "فرشاة أسنان", price: 12, image: "🪥", category: "household", description: "فرشاة أسنان ناعمة", rating: 4.2, reviews: 90, stock: 120 },
                { id: 185, name: "مناديل ورقية", price: 20, image: "🧻", category: "household", description: "مناديل ورقية ناعمة", rating: 4.3, reviews: 110, stock: 200 },
                { id: 186, name: "ورق تواليت", price: 25, image: "🧻", category: "household", description: "ورق تواليت عالي الجودة", rating: 4.4, reviews: 180, stock: 150 },
                { id: 187, name: "منظف أرضيات", price: 30, image: "🧽", category: "household", description: "منظف أرضيات معطر", rating: 4.5, reviews: 95, stock: 70 },
                { id: 188, name: "منظف زجاج", price: 22, image: "🪟", category: "household", description: "منظف زجاج ومرايا", rating: 4.2, reviews: 75, stock: 60 },
                { id: 189, name: "إسفنجة غسيل", price: 8, image: "🧽", category: "household", description: "إسفنجة غسيل الأطباق", rating: 4.1, reviews: 130, stock: 200 },
                { id: 190, name: "فوطة مطبخ", price: 15, image: "🧽", category: "household", description: "فوطة تنظيف المطبخ", rating: 4.0, reviews: 85, stock: 100 },
                { id: 191, name: "كيس قمامة", price: 12, image: "🗑️", category: "household", description: "أكياس قمامة قوية", rating: 4.2, reviews: 140, stock: 180 },
                { id: 192, name: "ورق ألومنيوم", price: 18, image: "📄", category: "household", description: "ورق ألومنيوم للطبخ", rating: 4.3, reviews: 100, stock: 90 },
                { id: 193, name: "ورق زبدة", price: 15, image: "📄", category: "household", description: "ورق زبدة للخبز", rating: 4.1, reviews: 70, stock: 80 },
                { id: 194, name: "أكياس طعام", price: 10, image: "🛍️", category: "household", description: "أكياس حفظ الطعام", rating: 4.0, reviews: 120, stock: 150 },
                { id: 195, name: "مبيد حشرات", price: 35, image: "🦟", category: "household", description: "مبيد حشرات فعال", rating: 4.4, reviews: 80, stock: 50 },
                { id: 196, name: "معطر جو", price: 28, image: "🌸", category: "household", description: "معطر جو برائحة الورد", rating: 4.3, reviews: 95, stock: 70 },
                { id: 197, name: "شمع أرضيات", price: 40, image: "✨", category: "household", description: "شمع تلميع الأرضيات", rating: 4.5, reviews: 60, stock: 40 },
                { id: 198, name: "منظف حمامات", price: 32, image: "🚿", category: "household", description: "منظف حمامات قوي", rating: 4.4, reviews: 85, stock: 55 },
                { id: 199, name: "صابون سائل", price: 20, image: "🧴", category: "household", description: "صابون سائل لليدين", rating: 4.2, reviews: 110, stock: 90 },
                { id: 200, name: "كريم ترطيب", price: 45, image: "🧴", category: "household", description: "كريم ترطيب للبشرة", rating: 4.6, reviews: 75, stock: 60 },
                { id: 201, name: "مزيل عرق", price: 30, image: "🧴", category: "household", description: "مزيل عرق طويل المفعول", rating: 4.3, reviews: 90, stock: 70 },
                { id: 202, name: "غسول فم", price: 35, image: "🧴", category: "household", description: "غسول فم منعش", rating: 4.4, reviews: 65, stock: 50 },
                { id: 203, name: "كريم حلاقة", price: 25, image: "🧴", category: "household", description: "كريم حلاقة ناعم", rating: 4.2, reviews: 55, stock: 45 },
                { id: 204, name: "شفرات حلاقة", price: 40, image: "🪒", category: "household", description: "شفرات حلاقة حادة", rating: 4.5, reviews: 70, stock: 80 },
                { id: 205, name: "قطن طبي", price: 15, image: "🩹", category: "household", description: "قطن طبي معقم", rating: 4.1, reviews: 85, stock: 100 },
                { id: 206, name: "بلاستر طبي", price: 12, image: "🩹", category: "household", description: "بلاستر طبي لاصق", rating: 4.0, reviews: 60, stock: 120 },
                { id: 207, name: "كحول طبي", price: 18, image: "🧴", category: "household", description: "كحول طبي للتعقيم", rating: 4.3, reviews: 95, stock: 80 },
                { id: 208, name: "ميزان حرارة", price: 50, image: "🌡️", category: "household", description: "ميزان حرارة رقمي", rating: 4.6, reviews: 40, stock: 30 },
                { id: 209, name: "مقص", price: 20, image: "✂️", category: "household", description: "مقص متعدد الاستخدامات", rating: 4.2, reviews: 50, stock: 60 },
                { id: 210, name: "شريط لاصق", price: 8, image: "📏", category: "household", description: "شريط لاصق شفاف", rating: 4.0, reviews: 75, stock: 100 }
            ]
        };


        // Categories
        const categories = [
            { name: "vegetables", icon: "🥬", title: "خضروات", color: "from-green-500 to-green-600" },
            { name: "fruits", icon: "🍎", title: "فواكه", color: "from-red-500 to-pink-600" },
            { name: "cold", icon: "🧊", title: "مشروبات باردة", color: "from-blue-500 to-cyan-600" },
            { name: "supermarket", icon: "🛒", title: "بقالة", color: "from-yellow-500 to-orange-600" },
            { name: "poultry", icon: "🐔", title: "دواجن", color: "from-amber-500 to-yellow-600" },
            { name: "meat", icon: "🥩", title: "لحوم", color: "from-red-600 to-red-700" },
            { name: "household", icon: "🧽", title: "أدوات منزلية", color: "from-purple-500 to-indigo-600" }
        ];

        // State Management
        let cart = [];
        let wishlist = [];
        let currentPage = 'home';
        let loyaltyPoints = 250;
        let isDarkMode = false;
        let isVoiceListening = false;

        // Recipes Database
        const recipes = [
            {
                id: 1,
                name: "سلطة خضراء منعشة",
                image: "🥗",
                ingredients: ["خس", "طماطم", "خيار", "جزر"],
                description: "سلطة صحية ومنعشة",
                cookTime: "10 دقائق",
                difficulty: "سهل"
            },
            {
                id: 2,
                name: "عصير فواكه طبيعي",
                image: "🧃",
                ingredients: ["برتقال", "تفاح", "موز"],
                description: "عصير طبيعي غني بالفيتامينات",
                cookTime: "5 دقائق",
                difficulty: "سهل جداً"
            },
            {
                id: 3,
                name: "دجاج مشوي بالأعشاب",
                image: "🍗",
                ingredients: ["دجاج كامل", "ثوم", "ريحان", "زيت طبخ"],
                description: "دجاج مشوي لذيذ ومتبل",
                cookTime: "45 دقيقة",
                difficulty: "متوسط"
            }
        ];

        // Initialize App
        function initApp() {
            populateCategories();
            populateFeaturedProducts();
            updateCartCount();
            updateWishlistCount();
            updateLoyaltyPoints();
        }

        // Populate Categories
        function populateCategories() {
            const categoryNav = document.getElementById('category-nav');
            categoryNav.innerHTML = categories.map(category => `
                <button onclick="showCategory('${category.name}')" 
                        class="w-full text-right p-4 rounded-xl glass-effect hover:bg-white/20 transition-all group">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center">
                            <span class="text-2xl ml-3">${category.icon}</span>
                            <span class="text-white font-semibold">${category.title}</span>
                        </div>
                        <svg class="w-5 h-5 text-white/70 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                        </svg>
                    </div>
                </button>
            `).join('');
        }

        // Populate Featured Products
        function populateFeaturedProducts() {
            const featuredContainer = document.getElementById('featured-products');
            const allProducts = Object.values(products).flat();
            const featuredProducts = allProducts.filter(p => p.onSale || p.rating >= 4.5).slice(0, 8);
            
            featuredContainer.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
        }

        // Create Product Card
        function createProductCard(product) {
            const stockClass = product.stock < 10 ? 'stock-low' : product.stock < 30 ? 'stock-medium' : 'stock-high';
            const stockText = product.stock < 10 ? 'قليل' : product.stock < 30 ? 'متوسط' : 'متوفر';
            
            return `
                <div class="product-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 ${wishlist.includes(product.id) ? 'favorited' : ''}">
                    <div class="stock-indicator ${stockClass}">${stockText}</div>
                    
                    ${product.onSale ? `
                        <div class="price-alert absolute top-10 right-10">
                            خصم ${product.discount}%
                        </div>
                    ` : ''}
                    
                    <div class="text-center mb-4">
                        <div class="text-6xl mb-3 cursor-pointer" onclick="showProductDetails(${product.id})">${product.image}</div>
                        <h3 class="text-xl font-bold text-gray-800 mb-2">${product.name}</h3>
                        <p class="text-gray-600 text-sm mb-3">${product.description}</p>
                        
                        <div class="rating-stars mb-2">
                            ${'⭐'.repeat(Math.floor(product.rating))} (${product.reviews})
                        </div>
                        
                        <div class="price-section mb-4">
                            ${product.originalPrice ? `
                                <span class="text-gray-400 line-through text-sm">${product.originalPrice} جنيه</span>
                            ` : ''}
                            <span class="text-2xl font-bold text-green-600">${product.price} جنيه</span>
                        </div>
                    </div>
                    
                    <div class="flex gap-2">
                        <button onclick="addToCart(${product.id})" 
                                class="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-4 rounded-xl font-bold hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105">
                            إضافة للسلة
                        </button>
                        <button onclick="toggleWishlist(${product.id})" 
                                class="bg-pink-500 text-white p-3 rounded-xl hover:bg-pink-600 transition-all transform hover:scale-105">
                            ${wishlist.includes(product.id) ? '❤️' : '🤍'}
                        </button>
                    </div>
                </div>
            `;
        }

        // Show Category
        function showCategory(categoryName) {
            currentPage = 'category';
            hideAllPages();
            document.getElementById('category-page').classList.remove('hidden');
            
            const category = categories.find(c => c.name === categoryName);
            document.getElementById('category-title').textContent = category.title;
            
            const categoryProducts = products[categoryName] || [];
            const container = document.getElementById('category-products');
            container.innerHTML = categoryProducts.map(product => createProductCard(product)).join('');
        }

        // Add to Cart
        function addToCart(productId) {
            const allProducts = Object.values(products).flat();
            const product = allProducts.find(p => p.id === productId);
            
            if (product && product.stock > 0) {
                const existingItem = cart.find(item => item.id === productId);
                
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({ ...product, quantity: 1 });
                }
                
                product.stock -= 1;
                updateCartCount();
                showNotification(`تم إضافة ${product.name} إلى السلة`, 'success');
                
                // Add bounce animation to cart icon
                document.getElementById('cart-count').classList.add('bounce-animation');
                setTimeout(() => {
                    document.getElementById('cart-count').classList.remove('bounce-animation');
                }, 1000);
            } else {
                showNotification('المنتج غير متوفر حالياً', 'error');
            }
        }

        // Toggle Wishlist
        function toggleWishlist(productId) {
            const index = wishlist.indexOf(productId);
            if (index > -1) {
                wishlist.splice(index, 1);
                showNotification('تم إزالة المنتج من المفضلة', 'info');
            } else {
                wishlist.push(productId);
                showNotification('تم إضافة المنتج للمفضلة', 'success');
            }
            updateWishlistCount();
            
            // Refresh current page to update heart icons
            if (currentPage === 'home') {
                populateFeaturedProducts();
            } else if (currentPage === 'category') {
                // Refresh category page
                const categoryTitle = document.getElementById('category-title').textContent;
                const category = categories.find(c => c.title === categoryTitle);
                if (category) showCategory(category.name);
            }
        }

        // Show Cart
        function showCart() {
            currentPage = 'cart';
            hideAllPages();
            document.getElementById('cart-page').classList.remove('hidden');
            populateCart();
        }

        // Populate Cart
        function populateCart() {
            const cartItems = document.getElementById('cart-items');
            const cartTotal = document.getElementById('cart-total');
            
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="text-center py-12">
                        <div class="text-6xl mb-4">🛒</div>
                        <h3 class="text-2xl font-bold text-white mb-4">السلة فارغة</h3>
                        <p class="text-white/70 mb-6">ابدأ بإضافة منتجات إلى سلة التسوق</p>
                        <button onclick="goHome()" class="bg-blue-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-all">
                            تصفح المنتجات
                        </button>
                    </div>
                `;
                cartTotal.textContent = '0 جنيه';
                return;
            }
            
            cartItems.innerHTML = cart.map(item => `
                <div class="glass-effect rounded-xl p-4 flex items-center justify-between">
                    <div class="flex items-center">
                        <div class="text-4xl ml-4">${item.image}</div>
                        <div>
                            <h4 class="text-lg font-bold text-white">${item.name}</h4>
                            <p class="text-white/70">${item.price} جنيه × ${item.quantity}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <button onclick="updateCartQuantity(${item.id}, -1)" class="bg-red-500 text-white w-8 h-8 rounded-full hover:bg-red-600">-</button>
                        <span class="text-white font-bold">${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.id}, 1)" class="bg-green-500 text-white w-8 h-8 rounded-full hover:bg-green-600">+</button>
                        <button onclick="removeFromCart(${item.id})" class="bg-gray-500 text-white px-3 py-1 rounded-lg hover:bg-gray-600 mr-2">حذف</button>
                    </div>
                </div>
            `).join('');
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotal.textContent = `${total} جنيه`;
        }

        // Update Cart Quantity
        function updateCartQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    populateCart();
                    updateCartCount();
                }
            }
        }

        // Remove from Cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            populateCart();
            updateCartCount();
            showNotification('تم حذف المنتج من السلة', 'info');
        }

        // Proceed to Checkout
        function proceedToCheckout() {
            if (cart.length === 0) {
                showNotification('السلة فارغة', 'error');
                return;
            }
            
            currentPage = 'checkout';
            hideAllPages();
            document.getElementById('checkout-page').classList.remove('hidden');
            
            // Setup form submission
            document.getElementById('checkout-form').onsubmit = function(e) {
                e.preventDefault();
                processOrder();
            };
        }

        // Process Order
        function processOrder() {
            // Simulate order processing
            showNotification('جاري معالجة الطلب...', 'info');
            
            setTimeout(() => {
                // Clear cart and show success
                cart = [];
                updateCartCount();
                loyaltyPoints += 25;
                updateLoyaltyPoints();
                
                currentPage = 'success';
                hideAllPages();
                document.getElementById('success-page').classList.remove('hidden');
                
                showNotification('تم تأكيد طلبك بنجاح!', 'success');
            }, 2000);
        }

        // Show Lucky Wheel
        function showLuckyWheel() {
            currentPage = 'wheel';
            hideAllPages();
            document.getElementById('wheel-page').classList.remove('hidden');
        }

        // Spin Wheel
        function spinWheel() {
            const wheel = document.getElementById('lucky-wheel');
            const result = document.getElementById('wheel-result');
            
            const prizes = ['خصم 10%', 'خصم 20%', 'شحن مجاني', 'خصم 5%', 'جائزة مفاجأة', 'خصم 15%'];
            const randomPrize = prizes[Math.floor(Math.random() * prizes.length)];
            const rotation = Math.floor(Math.random() * 360) + 1440; // At least 4 full rotations
            
            wheel.style.transform = `rotate(${rotation}deg)`;
            
            setTimeout(() => {
                result.textContent = `🎉 مبروك! فزت بـ ${randomPrize}`;
                showNotification(`فزت بـ ${randomPrize}!`, 'success');
            }, 3000);
        }

        // Show Recipes
        function showRecipes() {
            currentPage = 'recipes';
            hideAllPages();
            document.getElementById('recipes-page').classList.remove('hidden');
            populateRecipes();
        }

        // Populate Recipes
        function populateRecipes() {
            const container = document.getElementById('recipes-container');
            container.innerHTML = recipes.map(recipe => `
                <div class="glass-effect rounded-xl p-6 text-white">
                    <div class="text-center mb-4">
                        <div class="text-6xl mb-3">${recipe.image}</div>
                        <h3 class="text-xl font-bold mb-2">${recipe.name}</h3>
                        <p class="text-white/80 mb-3">${recipe.description}</p>
                    </div>
                    
                    <div class="space-y-2 mb-4">
                        <div class="flex justify-between">
                            <span>وقت التحضير:</span>
                            <span>${recipe.cookTime}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>الصعوبة:</span>
                            <span>${recipe.difficulty}</span>
                        </div>
                    </div>
                    
                    <div class="mb-4">
                        <h4 class="font-bold mb-2">المكونات:</h4>
                        <ul class="text-sm space-y-1">
                            ${recipe.ingredients.map(ingredient => `<li>• ${ingredient}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <button onclick="addRecipeToCart(${recipe.id})" class="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-all">
                        إضافة المكونات للسلة
                    </button>
                </div>
            `).join('');
        }

        // Add Recipe to Cart
        function addRecipeToCart(recipeId) {
            const recipe = recipes.find(r => r.id === recipeId);
            if (recipe) {
                const allProducts = Object.values(products).flat();
                let addedCount = 0;
                
                recipe.ingredients.forEach(ingredientName => {
                    const product = allProducts.find(p => p.name.includes(ingredientName) || ingredientName.includes(p.name));
                    if (product && product.stock > 0) {
                        addToCart(product.id);
                        addedCount++;
                    }
                });
                
                if (addedCount > 0) {
                    showNotification(`تم إضافة ${addedCount} من مكونات ${recipe.name} للسلة`, 'success');
                } else {
                    showNotification('بعض المكونات غير متوفرة حالياً', 'warning');
                }
            }
        }

        // Voice Search
        function startVoiceSearch() {
            if (!('webkitSpeechRecognition' in window)) {
                showNotification('البحث الصوتي غير مدعوم في هذا المتصفح', 'error');
                return;
            }
            
            const recognition = new webkitSpeechRecognition();
            const voiceBtn = document.querySelector('.voice-search');
            
            recognition.lang = 'ar-SA';
            recognition.continuous = false;
            recognition.interimResults = false;
            
            recognition.onstart = function() {
                isVoiceListening = true;
                voiceBtn.classList.add('listening');
                showNotification('استمع... تحدث الآن', 'info');
            };
            
            recognition.onresult = function(event) {
                const transcript = event.results[0][0].transcript;
                document.getElementById('search-input').value = transcript;
                handleSearch(transcript);
            };
            
            recognition.onend = function() {
                isVoiceListening = false;
                voiceBtn.classList.remove('listening');
            };
            
            recognition.onerror = function(event) {
                showNotification('خطأ في البحث الصوتي', 'error');
                voiceBtn.classList.remove('listening');
            };
            
            recognition.start();
        }

        // Handle Search
        function handleSearch(query) {
            if (!query.trim()) return;
            
            const allProducts = Object.values(products).flat();
            const results = allProducts.filter(product => 
                product.name.includes(query) || 
                product.description.includes(query) ||
                product.category.includes(query)
            );
            
            if (results.length > 0) {
                showSearchResults(results, query);
            } else {
                showNotification(`لم يتم العثور على نتائج لـ "${query}"`, 'info');
            }
        }

        // Show Search Results
        function showSearchResults(results, query) {
            currentPage = 'search';
            hideAllPages();
            
            // Create search page if it doesn't exist
            let searchPage = document.getElementById('search-page');
            if (!searchPage) {
                searchPage = document.createElement('div');
                searchPage.id = 'search-page';
                searchPage.className = 'hidden container mx-auto px-4 py-8';
                searchPage.innerHTML = `
                    <h2 id="search-title" class="text-4xl font-bold text-white mb-8 text-center"></h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="search-results"></div>
                `;
                document.getElementById('main-content').appendChild(searchPage);
            }
            
            searchPage.classList.remove('hidden');
            document.getElementById('search-title').textContent = `نتائج البحث عن "${query}"`;
            document.getElementById('search-results').innerHTML = results.map(product => createProductCard(product)).join('');
        }

        // Show Wishlist
        function showWishlist() {
            currentPage = 'wishlist';
            hideAllPages();
            
            // Create wishlist page if it doesn't exist
            let wishlistPage = document.getElementById('wishlist-page');
            if (!wishlistPage) {
                wishlistPage = document.createElement('div');
                wishlistPage.id = 'wishlist-page';
                wishlistPage.className = 'hidden container mx-auto px-4 py-8';
                wishlistPage.innerHTML = `
                    <h2 class="text-4xl font-bold text-white mb-8 text-center">❤️ قائمة المفضلة</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="wishlist-products"></div>
                `;
                document.getElementById('main-content').appendChild(wishlistPage);
            }
            
            wishlistPage.classList.remove('hidden');
            
            const allProducts = Object.values(products).flat();
            const wishlistProducts = allProducts.filter(product => wishlist.includes(product.id));
            
            const container = document.getElementById('wishlist-products');
            if (wishlistProducts.length === 0) {
                container.innerHTML = `
                    <div class="col-span-full text-center py-12">
                        <div class="text-6xl mb-4">💔</div>
                        <h3 class="text-2xl font-bold text-white mb-4">قائمة المفضلة فارغة</h3>
                        <p class="text-white/70 mb-6">ابدأ بإضافة منتجات إلى قائمة المفضلة</p>
                        <button onclick="goHome()" class="bg-pink-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-pink-600 transition-all">
                            تصفح المنتجات
                        </button>
                    </div>
                `;
            } else {
                container.innerHTML = wishlistProducts.map(product => createProductCard(product)).join('');
            }
        }

        // Quick Actions
        function quickReorder() {
            showNotification('ميزة الطلب السريع قريباً!', 'info');
        }

        function showCoupons() {
            showNotification('كوبونات الخصم متاحة في صفحة السلة', 'info');
        }

        function showComparison() {
            showNotification('ميزة مقارنة المنتجات قريباً!', 'info');
        }

        function showOrderHistory() {
            showNotification('تاريخ الطلبات قريباً!', 'info');
        }

        // Toggle Functions
        function toggleSidebar() {
            const sidebar = document.getElementById('sidebar');
            sidebar.classList.toggle('translate-x-full');
        }

        function toggleTheme() {
            isDarkMode = !isDarkMode;
            document.body.classList.toggle('dark-mode');
            
            const icon = document.getElementById('theme-icon');
            if (isDarkMode) {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>';
            } else {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>';
            }
        }

        function toggleQuickMenu() {
            const menu = document.getElementById('quick-menu');
            menu.classList.toggle('hidden');
        }

        function toggleChat() {
            const chatWindow = document.getElementById('chat-window');
            chatWindow.classList.toggle('hidden');
        }

        // Chat Functions
        function sendMessage() {
            const input = document.getElementById('chat-input');
            const messages = document.getElementById('chat-messages');
            
            if (input.value.trim()) {
                messages.innerHTML += `
                    <div class="text-right mb-2">
                        <div class="bg-blue-500 text-white p-3 rounded-lg inline-block">
                            ${input.value}
                        </div>
                    </div>
                `;
                
                // Auto response
                setTimeout(() => {
                    messages.innerHTML += `
                        <div class="bg-gray-100 p-3 rounded-lg mb-2">
                            شكراً لتواصلك معنا! سيتم الرد عليك قريباً.
                        </div>
                    `;
                    messages.scrollTop = messages.scrollHeight;
                }, 1000);
                
                input.value = '';
                messages.scrollTop = messages.scrollHeight;
            }
        }

        // Utility Functions
        function hideAllPages() {
            const pages = ['home-page', 'category-page', 'cart-page', 'checkout-page', 'success-page', 'wheel-page', 'recipes-page', 'search-page', 'wishlist-page'];
            pages.forEach(pageId => {
                const page = document.getElementById(pageId);
                if (page) page.classList.add('hidden');
            });
        }

        function goHome() {
            currentPage = 'home';
            hideAllPages();
            document.getElementById('home-page').classList.remove('hidden');
        }

        function updateCartCount() {
            const count = cart.reduce((sum, item) => sum + item.quantity, 0);
            document.getElementById('cart-count').textContent = count;
        }

        function updateWishlistCount() {
            document.getElementById('wishlist-count').textContent = wishlist.length;
        }

        function updateLoyaltyPoints() {
            document.getElementById('points-count').textContent = loyaltyPoints;
        }

        function showNotification(message, type = 'info') {
            const container = document.getElementById('notifications-container');
            const notification = document.createElement('div');
            
            const colors = {
                success: 'bg-green-500',
                error: 'bg-red-500',
                warning: 'bg-yellow-500',
                info: 'bg-blue-500'
            };
            
            notification.className = `notification ${colors[type]} text-white p-4 rounded-lg shadow-lg mb-4`;
            notification.innerHTML = `
                <div class="flex items-center justify-between">
                    <span>${message}</span>
                    <button onclick="this.parentElement.parentElement.remove()" class="text-white hover:text-gray-200">
                        ✕
                    </button>
                </div>
            `;
            
            container.appendChild(notification);
            
            // Show notification
            setTimeout(() => notification.classList.add('show'), 100);
            
            // Auto remove after 5 seconds
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }, 5000);
        }

        // Initialize app when page loads
        document.addEventListener('DOMContentLoaded', initApp);

        // Handle Enter key in chat
        document.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && e.target.id === 'chat-input') {
                sendMessage();
            }
        });
(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'972e5ee82282ee57',t:'MTc1NTgyMzc3MS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();
