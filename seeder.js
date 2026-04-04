const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Author = require('./models/Author');
const Book = require('./models/Book');
const Student = require('./models/Student');
const LibraryAttendant = require('./models/LibraryAttendant');

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

// ──────────────────────────────────────────────────────────────
// REALISTIC DATA ARRAYS
// ──────────────────────────────────────────────────────────────

const firstNames = [
  'Adaeze', 'Chinedu', 'Fatima', 'Emeka', 'Ngozi', 'Tunde', 'Amara', 'Obinna',
  'Kemi', 'Yusuf', 'Chiamaka', 'Ifeanyi', 'Aisha', 'Oluwaseun', 'Blessing',
  'Chidera', 'Halima', 'Ikechukwu', 'Zainab', 'Olumide', 'Nneka', 'Abdullahi',
  'Chioma', 'Babatunde', 'Folake', 'Uche', 'Mariam', 'Chukwuma', 'Damilola',
  'Ebuka', 'Grace', 'Hassan', 'Ifeoma', 'Joshua', 'Kehinde', 'Lilian',
  'Mohammed', 'Nkechi', 'Oluwadamilare', 'Peace', 'Rasheed', 'Sarah', 'Taiwo',
  'Ugochukwu', 'Victoria', 'Wale', 'Xander', 'Yetunde', 'Zikora', 'Adeola',
  'Bola', 'Chinonso', 'Deborah', 'Emmanuel', 'Funke', 'Godwin', 'Henry',
  'Isioma', 'James', 'Kalu', 'Lydia', 'Michael', 'Nnenna', 'Obi', 'Patrick',
  'Queen', 'Ruth', 'Samuel', 'Tochi', 'Uzoma', 'Vivian', 'Williams', 'Yemi',
  'Adebayo', 'Bukola', 'Clement', 'Diana', 'Felix', 'Gloria', 'Ibrahim'
];

const lastNames = [
  'Okonkwo', 'Adeyemi', 'Ibrahim', 'Eze', 'Abubakar', 'Okafor', 'Balogun',
  'Nwosu', 'Ogunleye', 'Usman', 'Onyeka', 'Adebayo', 'Aliyu', 'Chukwu',
  'Olawale', 'Amadi', 'Musa', 'Nnamdi', 'Oladipo', 'Suleiman', 'Agu',
  'Bakare', 'Chidiebere', 'Danjuma', 'Ekwueme', 'Fashola', 'Gbadamosi',
  'Haruna', 'Igwe', 'Johnson', 'Kalu', 'Lawal', 'Maduka', 'Nwachukwu',
  'Ojo', 'Peters', 'Quadri', 'Rufai', 'Salami', 'Tella', 'Udoh', 'Vande',
  'Williams', 'Yakubu', 'Zubair', 'Adeniyi', 'Bamidele', 'Chima', 'Dasuki',
  'Emefiele'
];

const authorsList = [
  { name: 'Chinua Achebe', bio: 'Nigerian novelist, poet, and critic, best known for Things Fall Apart. Widely regarded as the father of modern African literature.', nationality: 'Nigerian' },
  { name: 'Wole Soyinka', bio: 'Nigerian playwright, novelist, poet, and Nobel laureate in Literature. Known for his powerful political commentary.', nationality: 'Nigerian' },
  { name: 'Chimamanda Ngozi Adichie', bio: 'Nigerian author and feminist icon. Her works include Purple Hibiscus, Half of a Yellow Sun, and Americanah.', nationality: 'Nigerian' },
  { name: 'Ben Okri', bio: 'Nigerian-British poet and novelist. Won the Booker Prize for The Famished Road. Known for magical realism.', nationality: 'Nigerian' },
  { name: 'Buchi Emecheta', bio: 'Nigerian-British novelist whose works focus on female experiences in both Nigeria and the United Kingdom.', nationality: 'Nigerian' },
  { name: 'Cyprian Ekwensi', bio: 'Nigerian author known for popular fiction. His novel People of the City was one of the first Nigerian novels.', nationality: 'Nigerian' },
  { name: 'Flora Nwapa', bio: 'Nigerian novelist, poet, and politician. Known as the first Nigerian woman novelist with Efuru.', nationality: 'Nigerian' },
  { name: 'Amos Tutuola', bio: 'Nigerian author known for The Palm-Wine Drinkard, a blend of Yoruba folklore and modern storytelling.', nationality: 'Nigerian' },
  { name: 'Elechi Amadi', bio: 'Nigerian novelist known for The Concubine and other works depicting pre-colonial Igbo society.', nationality: 'Nigerian' },
  { name: 'Ngugi wa Thiongo', bio: 'Kenyan writer and academic who writes primarily in Gikuyu. A leading voice in postcolonial literature.', nationality: 'Kenyan' },
  { name: 'Nadine Gordimer', bio: 'South African writer and activist. Nobel Prize laureate known for her examination of apartheid themes.', nationality: 'South African' },
  { name: 'J.M. Coetzee', bio: 'South African-born novelist, essayist, and Nobel laureate. Known for Disgrace and Waiting for the Barbarians.', nationality: 'South African' },
  { name: 'Tsitsi Dangarembga', bio: 'Zimbabwean novelist and filmmaker. Author of Nervous Conditions, a cornerstone of African feminist literature.', nationality: 'Zimbabwean' },
  { name: 'Ayi Kwei Armah', bio: 'Ghanaian novelist. Known for The Beautyful Ones Are Not Yet Born, a critique of post-independence corruption.', nationality: 'Ghanaian' },
  { name: 'Mariama Bâ', bio: 'Senegalese author known for So Long a Letter, a powerful exploration of women\'s experiences in West Africa.', nationality: 'Senegalese' },
  { name: 'Okot p\'Bitek', bio: 'Ugandan poet and author. Known for Song of Lawino, a celebration of traditional African culture.', nationality: 'Ugandan' },
  { name: 'Aminatta Forna', bio: 'Scottish-Sierra Leonean author known for novels exploring memory, war, and identity in Africa.', nationality: 'Sierra Leonean' },
  { name: 'Nuruddin Farah', bio: 'Somali novelist. Known for exploring the political landscape of Somalia through fiction.', nationality: 'Somali' },
  { name: 'Ama Ata Aidoo', bio: 'Ghanaian author, poet, and playwright. Known for Our Sister Killjoy and other feminist works.', nationality: 'Ghanaian' },
  { name: 'Helon Habila', bio: 'Nigerian author and professor. Known for Oil on Water and Measuring Time.', nationality: 'Nigerian' },
  { name: 'Teju Cole', bio: 'Nigerian-American writer, art historian, and photographer. Known for Open City and Every Day Is for the Thief.', nationality: 'Nigerian-American' },
  { name: 'NoViolet Bulawayo', bio: 'Zimbabwean novelist, author of We Need New Names. Known for vivid portrayals of immigration and identity.', nationality: 'Zimbabwean' },
  { name: 'Yaa Gyasi', bio: 'Ghanaian-American novelist. Author of Homegoing, spanning 300 years of a family history across continents.', nationality: 'Ghanaian-American' },
  { name: 'Nnedi Okofor', bio: 'Nigerian-American author of science fiction and fantasy. Known for Binti and Who Fears Death.', nationality: 'Nigerian-American' },
  { name: 'Chigozie Obioma', bio: 'Nigerian writer. Two-time Booker Prize finalist for The Fishermen and An Orchestra of Minorities.', nationality: 'Nigerian' },
  { name: 'Ayobami Adebayo', bio: 'Nigerian author known for Stay with Me, exploring love and desperation in a Nigerian marriage.', nationality: 'Nigerian' },
  { name: 'Lola Shoneyin', bio: 'Nigerian poet and novelist. Author of The Secret Lives of Baba Segi\'s Wives.', nationality: 'Nigerian' },
  { name: 'Sefi Atta', bio: 'Nigerian author whose works explore themes of family, class, and the Nigerian diaspora experience.', nationality: 'Nigerian' },
  { name: 'Tade Thompson', bio: 'Nigerian-British author known for the Wormwood trilogy. Award-winning science fiction storyteller.', nationality: 'Nigerian-British' },
  { name: 'Oyinkan Braithwaite', bio: 'Nigerian author known for My Sister the Serial Killer, a darkly comic thriller set in Lagos.', nationality: 'Nigerian' },
  { name: 'Delia Owens', bio: 'American author and zoologist. Known for Where the Crawdads Sing, a mystery set in the marshlands.', nationality: 'American' },
  { name: 'Malcolm Gladwell', bio: 'Canadian journalist and author. Known for Outliers, The Tipping Point, and Blink.', nationality: 'Canadian' },
  { name: 'Yuval Noah Harari', bio: 'Israeli historian and author of Sapiens, Homo Deus, and 21 Lessons for the 21st Century.', nationality: 'Israeli' },
  { name: 'Michelle Obama', bio: 'American attorney and author. Her memoir Becoming became one of the best-selling books of all time.', nationality: 'American' },
  { name: 'Stephen Hawking', bio: 'British theoretical physicist and author, known for A Brief History of Time and other science works.', nationality: 'British' },
  { name: 'James Clear', bio: 'American author and speaker focused on habits, decision making, and continuous improvement.', nationality: 'American' },
  { name: 'Robert Greene', bio: 'American author known for The 48 Laws of Power and other books on strategy and human nature.', nationality: 'American' },
  { name: 'Mark Manson', bio: 'American self-help author and blogger. Known for The Subtle Art of Not Giving a F*ck.', nationality: 'American' },
  { name: 'Paulo Coelho', bio: 'Brazilian lyricist and novelist. Known for The Alchemist, one of the best-selling books in history.', nationality: 'Brazilian' },
  { name: 'Agatha Christie', bio: 'British writer known as the Queen of Mystery. Created Hercule Poirot and Miss Marple characters.', nationality: 'British' },
  { name: 'Isaac Asimov', bio: 'American author and professor of biochemistry. Known for the Foundation series and the Robot series.', nationality: 'American' },
  { name: 'Carl Sagan', bio: 'American astronomer and science communicator. Author of Cosmos and Contact, inspiring scientific curiosity.', nationality: 'American' },
  { name: 'Neil deGrasse Tyson', bio: 'American astrophysicist and science communicator. Author of Astrophysics for People in a Hurry.', nationality: 'American' },
  { name: 'Maya Angelou', bio: 'American poet, author, and civil rights activist. Known for I Know Why the Caged Bird Sings.', nationality: 'American' },
  { name: 'Walter Isaacson', bio: 'American author and journalist known for biographies of Steve Jobs, Einstein, and Leonardo da Vinci.', nationality: 'American' },
  { name: 'Dan Brown', bio: 'American author known for the Robert Langdon thriller series including The Da Vinci Code.', nationality: 'American' },
  { name: 'George Orwell', bio: 'English novelist and essayist. Known for 1984 and Animal Farm, powerful critiques of totalitarianism.', nationality: 'British' },
  { name: 'Haruki Murakami', bio: 'Japanese writer. Known for surreal and imaginative novels like Norwegian Wood and Kafka on the Shore.', nationality: 'Japanese' },
  { name: 'Gabriel Garcia Marquez', bio: 'Colombian novelist and Nobel laureate. Known for One Hundred Years of Solitude and Love in the Time of Cholera.', nationality: 'Colombian' },
  { name: 'Toni Morrison', bio: 'American novelist and Nobel Prize laureate. Known for Beloved, Song of Solomon, and The Bluest Eye.', nationality: 'American' }
];

const genres = ['Fiction', 'Non-Fiction', 'Science', 'History', 'Biography', 'Fantasy', 'Mystery', 'Thriller', 'Romance', 'Self-Help'];

const bookTemplates = [
  // Fiction (30 books)
  { title: 'Things Fall Apart', genre: 'Fiction', desc: 'The story of Okonkwo, a leader and champion wrestler in a Nigerian village, as European missionaries arrive and colonial forces disrupt traditional Igbo society.' },
  { title: 'Half of a Yellow Sun', genre: 'Fiction', desc: 'Set during the Nigerian Civil War, this novel follows the lives of several characters as they navigate love, loyalty, and the devastating Biafran conflict.' },
  { title: 'Purple Hibiscus', genre: 'Fiction', desc: 'A coming-of-age story set in postcolonial Nigeria, exploring the tension between traditional values and modernity through a teenager\'s eyes.' },
  { title: 'The Famished Road', genre: 'Fiction', desc: 'A spirit child navigates the chaotic world of a Nigerian ghetto in this magical realist masterpiece about the cycle of life and death.' },
  { title: 'Americanah', genre: 'Fiction', desc: 'A young Nigerian woman emigrates to the United States, where she confronts issues of race, identity, and belonging while blogging about her experiences.' },
  { title: 'We Need New Names', genre: 'Fiction', desc: 'The story of Darling, a young Zimbabwean girl who moves to America and grapples with the dislocations of emigration and growing up between two worlds.' },
  { title: 'The Fishermen', genre: 'Fiction', desc: 'Four brothers in a small Nigerian town have their lives changed forever after a local madman prophesies that one will kill another.' },
  { title: 'Stay with Me', genre: 'Fiction', desc: 'Set in 1980s Nigeria, this novel explores a young couple\'s marriage as it is tested by societal expectations about fertility and family.' },
  { title: 'My Sister the Serial Killer', genre: 'Fiction', desc: 'A darkly comic novel set in Lagos about a nurse who must protect her beautiful, deadly younger sister from the consequences of her crimes.' },
  { title: 'The Secret Lives of Baba Segi\'s Wives', genre: 'Fiction', desc: 'A polygamous household in Nigeria is thrown into chaos when the newest wife arrives and secrets begin to unravel among the family.' },
  { title: 'Nervous Conditions', genre: 'Fiction', desc: 'A Zimbabwean girl\'s journey through colonial education and the tensions between liberation and cultural identity in 1960s Rhodesia.' },
  { title: 'So Long a Letter', genre: 'Fiction', desc: 'Written as a long letter, this novel explores a Senegalese woman\'s reflections on her marriage, friendship, and the role of women in Islamic society.' },
  { title: 'The Palm-Wine Drinkard', genre: 'Fiction', desc: 'A fantastical journey through the world of the dead as a man goes in search of his palm-wine tapster, blending Yoruba folklore with inventive storytelling.' },
  { title: 'The Concubine', genre: 'Fiction', desc: 'A tragic love story set in pre-colonial Nigeria, where a beautiful woman is cursed to bring misfortune to every man who loves her.' },
  { title: 'Homegoing', genre: 'Fiction', desc: 'An epic tale spanning 300 years, following two half-sisters and their descendants through the slave trade, colonization, and into modern America.' },
  { title: 'Open City', genre: 'Fiction', desc: 'A Nigerian psychiatrist walks through Manhattan, reflecting on memory, identity, and the hidden connections that bind people across cultures.' },
  { title: 'Every Day Is for the Thief', genre: 'Fiction', desc: 'A young Nigerian returns to Lagos after years abroad and rediscovers a city both familiar and strange, wrestling with corruption and beauty.' },
  { title: 'Oil on Water', genre: 'Fiction', desc: 'Two journalists venture into the creeks of the Niger Delta to find a kidnapped British woman, uncovering the environmental devastation of the oil industry.' },
  { title: 'The Beautyful Ones Are Not Yet Born', genre: 'Fiction', desc: 'A nameless man in post-independence Ghana struggles against the pervasive corruption consuming his society while trying to maintain his integrity.' },
  { title: 'Song of Lawino', genre: 'Fiction', desc: 'A poetic monologue in which a traditional Acholi woman laments her husband\'s adoption of Western customs and his rejection of their cultural heritage.' },
  { title: 'Beloved', genre: 'Fiction', desc: 'A formerly enslaved woman is haunted by the ghost of her dead baby in this searing exploration of the emotional legacy of slavery in America.' },
  { title: 'One Hundred Years of Solitude', genre: 'Fiction', desc: 'The multi-generational saga of the Buendía family in the mythical town of Macondo, blending reality and fantasy in Latin American storytelling.' },
  { title: 'Norwegian Wood', genre: 'Fiction', desc: 'A nostalgic story of loss and sexuality set in 1960s Tokyo, following a college student caught between two very different women.' },
  { title: '1984', genre: 'Fiction', desc: 'In a totalitarian society ruled by Big Brother, Winston Smith risks everything for truth and love in this chilling vision of absolute government control.' },
  { title: 'Animal Farm', genre: 'Fiction', desc: 'A satirical allegory where farm animals overthrow their human farmer, only to see their revolution betrayed by their pig leaders.' },
  { title: 'The Alchemist', genre: 'Fiction', desc: 'A shepherd boy journeys from Spain to Egypt in search of a treasure, discovering along the way that the real treasure lies within.' },
  { title: 'Where the Crawdads Sing', genre: 'Fiction', desc: 'A murder mystery intertwined with a coming-of-age story of a girl abandoned in the marshlands of North Carolina.' },
  { title: 'An Orchestra of Minorities', genre: 'Fiction', desc: 'A Nigerian poultry farmer sacrifices everything for love, told through the voice of his chi—his guardian spirit—in Igbo cosmology.' },
  { title: 'Efuru', genre: 'Fiction', desc: 'The first novel by a Nigerian woman, telling the story of a beautiful and industrious Igbo woman whose life defies convention.' },
  { title: 'People of the City', genre: 'Fiction', desc: 'A journalist in 1950s Lagos navigates city life, love, and ambition in this vibrant portrait of Nigerian urban culture.' },

  // Non-Fiction (15 books)
  { title: 'Sapiens: A Brief History of Humankind', genre: 'Non-Fiction', desc: 'A sweeping history of the human species from the Stone Age to the present, examining how biology and history have defined us.' },
  { title: 'Becoming', genre: 'Non-Fiction', desc: 'Michelle Obama\'s intimate memoir chronicling her journey from the South Side of Chicago to the White House and beyond.' },
  { title: 'Homo Deus: A Brief History of Tomorrow', genre: 'Non-Fiction', desc: 'A thought-provoking look at humanity\'s future, exploring how technology and artificial intelligence may reshape civilization.' },
  { title: '21 Lessons for the 21st Century', genre: 'Non-Fiction', desc: 'Yuval Noah Harari tackles the most urgent questions of our time, from technology and politics to religion and climate change.' },
  { title: 'The Tipping Point', genre: 'Non-Fiction', desc: 'An exploration of how small actions can trigger a cascade of change, examining the social dynamics behind trends and epidemics.' },
  { title: 'Outliers: The Story of Success', genre: 'Non-Fiction', desc: 'Malcolm Gladwell challenges our understanding of success, showing how culture, timing, and opportunity play bigger roles than talent alone.' },
  { title: 'Blink: The Power of Thinking Without Thinking', genre: 'Non-Fiction', desc: 'An investigation into the power of snap judgments and first impressions, revealing when intuition succeeds and when it fails.' },
  { title: 'There Was a Country', genre: 'Non-Fiction', desc: 'Chinua Achebe\'s personal account of the Nigerian Civil War, blending memoir with political commentary on African history.' },
  { title: 'Dear Ijeawele', genre: 'Non-Fiction', desc: 'Chimamanda Ngozi Adichie\'s manifesto on raising children as feminists, written as a letter to a friend who just had a baby girl.' },
  { title: 'We Should All Be Feminists', genre: 'Non-Fiction', desc: 'A powerful essay adapted from a TEDx talk, making the case for feminism as a universal human concern rather than just a women\'s issue.' },
  { title: 'Long Walk to Freedom', genre: 'Non-Fiction', desc: 'Nelson Mandela\'s autobiography recounting his early life, education, and 27 years in prison before becoming South Africa\'s first Black president.' },
  { title: 'Born a Crime', genre: 'Non-Fiction', desc: 'Trevor Noah\'s memoir about growing up in South Africa during and after apartheid, told with humor and emotional depth.' },
  { title: 'The Autobiography of Malcolm X', genre: 'Non-Fiction', desc: 'The life story of Malcolm X, from his troubled youth to his transformation into one of the most influential civil rights leaders in history.' },
  { title: 'Educated', genre: 'Non-Fiction', desc: 'A memoir about a young girl who, kept out of school by her survivalist father, educates herself enough to leave home and earn a PhD from Cambridge.' },
  { title: 'Factfulness', genre: 'Non-Fiction', desc: 'Hans Rosling presents ten instincts that distort our perspective of the world and shows why the world is in better shape than we think.' },

  // Science (15 books)
  { title: 'A Brief History of Time', genre: 'Science', desc: 'Stephen Hawking explores the origins and fate of the universe, making complex concepts like black holes and the Big Bang accessible to all.' },
  { title: 'Cosmos', genre: 'Science', desc: 'Carl Sagan takes readers on a journey through the universe, covering topics from the origin of life to the future of space exploration.' },
  { title: 'Astrophysics for People in a Hurry', genre: 'Science', desc: 'Neil deGrasse Tyson distills the universe into bite-sized chapters, covering everything from the Big Bang to dark energy.' },
  { title: 'The Selfish Gene', genre: 'Science', desc: 'Richard Dawkins revolutionizes our understanding of evolution by arguing that genes, not organisms, are the true units of natural selection.' },
  { title: 'Silent Spring', genre: 'Science', desc: 'Rachel Carson\'s groundbreaking work on the environmental damage caused by pesticides, sparking the modern environmental movement.' },
  { title: 'The Gene: An Intimate History', genre: 'Science', desc: 'A sweeping narrative of the gene from Mendel to CRISPR, exploring how genetic knowledge is reshaping medicine, identity, and society.' },
  { title: 'Thinking, Fast and Slow', genre: 'Science', desc: 'Daniel Kahneman reveals two systems of thought—fast intuitive thinking and slow deliberate reasoning—and how they shape our judgments.' },
  { title: 'The Origin of Species', genre: 'Science', desc: 'Charles Darwin\'s foundational work introducing the theory of evolution by natural selection, transforming our understanding of life.' },
  { title: 'The Structure of Scientific Revolutions', genre: 'Science', desc: 'Thomas Kuhn\'s landmark work arguing that scientific progress is not gradual but occurs through paradigm shifts.' },
  { title: 'The Double Helix', genre: 'Science', desc: 'James Watson\'s personal account of the race to discover the structure of DNA, revealing the human drama behind scientific breakthroughs.' },
  { title: 'Relativity: The Special and General Theory', genre: 'Science', desc: 'Albert Einstein\'s own explanation of his theories of relativity, written for a general audience with remarkable clarity.' },
  { title: 'The Elegant Universe', genre: 'Science', desc: 'Brian Greene explains string theory and the quest for a unified theory of physics through vivid analogies and lucid prose.' },
  { title: 'Guns, Germs, and Steel', genre: 'Science', desc: 'Jared Diamond examines why some civilizations advanced faster than others, linking geography, agriculture, and technology to human destiny.' },
  { title: 'The Immortal Life of Henrietta Lacks', genre: 'Science', desc: 'The story of Henrietta Lacks and the immortal cell line taken from her, raising profound questions about race, ethics, and medical research.' },
  { title: 'The Code Book', genre: 'Science', desc: 'Simon Singh traces the evolution of cryptography from ancient Egypt to quantum computing, revealing the secret science of codes and ciphers.' },

  // History (15 books)
  { title: 'Roots: The Saga of an American Family', genre: 'History', desc: 'Alex Haley traces his family lineage from Africa to America through seven generations of slavery and emancipation.' },
  { title: 'A History of the World in 6 Glasses', genre: 'History', desc: 'Tom Standage tells the story of human civilization through six beverages: beer, wine, spirits, coffee, tea, and Coca-Cola.' },
  { title: 'The Art of War', genre: 'History', desc: 'Sun Tzu\'s ancient Chinese military treatise on strategy and tactics, still relevant in modern business and leadership contexts.' },
  { title: 'The Histories', genre: 'History', desc: 'Herodotus chronicles the Greco-Persian Wars and the cultures of the ancient world in the first great work of Western history.' },
  { title: 'The Rise and Fall of the Third Reich', genre: 'History', desc: 'William Shirer\'s comprehensive account of Nazi Germany, from its rise to power through its devastating collapse.' },
  { title: 'Empire of the Sun', genre: 'History', desc: 'J.G. Ballard\'s semi-autobiographical novel about a British boy\'s survival in a Japanese internment camp during World War II.' },
  { title: 'King Leopold\'s Ghost', genre: 'History', desc: 'Adam Hochschild exposes the brutal exploitation of the Congo under Belgian colonial rule, one of history\'s greatest atrocities.' },
  { title: 'The Scramble for Africa', genre: 'History', desc: 'Thomas Pakenham details the European colonization of Africa in the late 19th century, revealing the power struggles that shaped the continent.' },
  { title: 'How Europe Underdeveloped Africa', genre: 'History', desc: 'Walter Rodney argues that European colonialism systematically exploited and underdeveloped Africa for centuries.' },
  { title: 'Africans: The History of a Continent', genre: 'History', desc: 'John Iliffe provides a comprehensive history of Africa from the earliest humans to the challenges of the modern era.' },
  { title: 'The Interesting Narrative of Olaudah Equiano', genre: 'History', desc: 'One of the first autobiographies by an African, recounting Equiano\'s capture into slavery, his liberation, and advocacy for abolition.' },
  { title: 'Things Hidden Since the Foundation of the World', genre: 'History', desc: 'René Girard explores the roots of human conflict and culture through the lens of mimetic theory and religious history.' },
  { title: 'A People\'s History of the United States', genre: 'History', desc: 'Howard Zinn retells American history from the perspective of ordinary people—laborers, women, minorities—rather than political elites.' },
  { title: 'Civilization and Its Discontents', genre: 'History', desc: 'Sigmund Freud examines the fundamental tensions between the individual and society, arguing that civilization demands the sacrifice of instinctual desires.' },
  { title: 'When We Ruled', genre: 'History', desc: 'Robin Walker showcases the great African empires and civilizations that flourished before European colonization.' },

  // Biography (15 books)
  { title: 'Steve Jobs', genre: 'Biography', desc: 'Walter Isaacson\'s authorized biography of the Apple co-founder, drawn from forty interviews with Jobs and over a hundred with family and associates.' },
  { title: 'Einstein: His Life and Universe', genre: 'Biography', desc: 'A comprehensive biography of Albert Einstein, exploring how his rebellious spirit and imagination led to revolutionary scientific discoveries.' },
  { title: 'Leonardo da Vinci', genre: 'Biography', desc: 'Walter Isaacson brings the Renaissance genius to life, exploring his art, science, and insatiable curiosity.' },
  { title: 'I Know Why the Caged Bird Sings', genre: 'Biography', desc: 'Maya Angelou\'s powerful memoir of her early years, dealing with racism, trauma, and the transformative power of literature and self-expression.' },
  { title: 'The Diary of a Young Girl', genre: 'Biography', desc: 'Anne Frank\'s diary entries during two years of hiding from Nazi persecution, a testament to the human spirit in the darkest times.' },
  { title: 'Mandela: Long Walk to Freedom (Abridged)', genre: 'Biography', desc: 'The condensed version of Nelson Mandela\'s autobiography covering his life from childhood to presidency.' },
  { title: 'Shoe Dog', genre: 'Biography', desc: 'Phil Knight\'s memoir about co-founding Nike, revealing the risky decisions and setbacks that built one of the world\'s most iconic brands.' },
  { title: 'The Story of My Experiments with Truth', genre: 'Biography', desc: 'Mahatma Gandhi\'s autobiography covering his moral and spiritual development and his path toward nonviolent resistance.' },
  { title: 'A Promised Land', genre: 'Biography', desc: 'Barack Obama\'s presidential memoir reflecting on his political career, the challenges of governing, and America\'s ongoing struggle for equality.' },
  { title: 'Titan: The Life of John D. Rockefeller', genre: 'Biography', desc: 'Ron Chernow\'s definitive biography of the richest American ever, exploring the man behind Standard Oil and modern philanthropy.' },
  { title: 'Alexander Hamilton', genre: 'Biography', desc: 'Ron Chernow\'s biography of the founding father who shaped the U.S. financial system, inspiring the acclaimed Broadway musical.' },
  { title: 'Catherine the Great', genre: 'Biography', desc: 'Robert Massie\'s portrait of the German princess who became Russia\'s most powerful empress through intelligence and determination.' },
  { title: 'Malcolm X: A Life of Reinvention', genre: 'Biography', desc: 'Manning Marable\'s Pulitzer Prize-winning biography offering new revelations about Malcolm X\'s life and assassination.' },
  { title: 'Frida: A Biography of Frida Kahlo', genre: 'Biography', desc: 'Hayden Herrera chronicles the life of the iconic Mexican artist, her passionate art, and her tumultuous relationship with Diego Rivera.' },
  { title: 'Elon Musk', genre: 'Biography', desc: 'Walter Isaacson\'s biography of the visionary entrepreneur behind Tesla, SpaceX, and other world-changing ventures.' },

  // Fantasy (12 books)
  { title: 'Who Fears Death', genre: 'Fantasy', desc: 'Set in post-apocalyptic Africa, a young woman discovers she has magical powers and must confront the sorcerer who has terrorized her people.' },
  { title: 'Binti', genre: 'Fantasy', desc: 'A Himba girl becomes the first of her people to attend an interstellar university, but her journey is disrupted by an alien attack.' },
  { title: 'Akata Witch', genre: 'Fantasy', desc: 'A Nigerian-American girl discovers she has magical powers and is drawn into a hidden world of Nigerian folklore and mysticism.' },
  { title: 'The Rage of Dragons', genre: 'Fantasy', desc: 'A Bronze Age African-inspired epic about a young man who seeks revenge against those who destroyed his family, using forbidden magic.' },
  { title: 'Children of Blood and Bone', genre: 'Fantasy', desc: 'In a West African-inspired fantasy world, a young girl must restore magic to her land before a ruthless king eliminates its last traces.' },
  { title: 'Redemption in Indigo', genre: 'Fantasy', desc: 'A retelling of a Senegalese folk tale about a woman who receives a magical gift of chaos, pursued by supernatural trickster spirits.' },
  { title: 'The Wormwood Trilogy: Rosewater', genre: 'Fantasy', desc: 'In future Nigeria, a city grows around a mysterious alien biodome, and a man with psychic abilities becomes entangled in its secrets.' },
  { title: 'Pet', genre: 'Fantasy', desc: 'In a utopian society where monsters have supposedly been vanquished, a young girl discovers that evil still lurks beneath the surface.' },
  { title: 'A Master of Djinn', genre: 'Fantasy', desc: 'In an alternate 1912 Cairo, a government agent must track down a mysterious figure who claims to be the legendary al-Jahiz.' },
  { title: 'Black Leopard Red Wolf', genre: 'Fantasy', desc: 'An epic fantasy inspired by African mythology, where a tracker is hired to find a lost boy, uncovering conspiracies and supernatural dangers.' },
  { title: 'Remote Control', genre: 'Fantasy', desc: 'A young Ghanaian girl discovers she has a deadly power and must roam the countryside, feared by everyone she encounters.' },
  { title: 'The Shadow King', genre: 'Fantasy', desc: 'Set during the Italian invasion of Ethiopia in 1935, ordinary women rise up as warriors to defend their homeland against colonial aggression.' },

  // Mystery (12 books)
  { title: 'Murder on the Orient Express', genre: 'Mystery', desc: 'Detective Hercule Poirot investigates the murder of a fellow passenger aboard the famous Orient Express, uncovering a web of interconnected secrets.' },
  { title: 'And Then There Were None', genre: 'Mystery', desc: 'Ten strangers are lured to a remote island and killed one by one, matching the verses of a children\'s nursery rhyme.' },
  { title: 'The Girl with the Dragon Tattoo', genre: 'Mystery', desc: 'A journalist and a brilliant hacker investigate a decades-old disappearance in a wealthy Swedish family with dark secrets.' },
  { title: 'Big Little Lies', genre: 'Mystery', desc: 'Three women\'s seemingly perfect lives unravel to a murder at a school trivia night, exposing abuse, betrayal, and dangerous secrets.' },
  { title: 'The Silent Patient', genre: 'Mystery', desc: 'A famous painter shoots her husband and then never speaks again. A psychotherapist becomes obsessed with uncovering her motives.' },
  { title: 'Gone Girl', genre: 'Mystery', desc: 'On their fifth wedding anniversary, a woman disappears and her husband becomes the prime suspect in this twisting tale of a toxic marriage.' },
  { title: 'In the Woods', genre: 'Mystery', desc: 'A Dublin detective investigates the murder of a child in the same woods where his own childhood companions disappeared twenty years ago.' },
  { title: 'The No. 1 Ladies\' Detective Agency', genre: 'Mystery', desc: 'Precious Ramotswe opens Botswana\'s first female-run detective agency, solving cases with wisdom, humor, and traditional values.' },
  { title: 'Death on the Nile', genre: 'Mystery', desc: 'Hercule Poirot investigates the murder of a young heiress during a cruise on the Nile, where every passenger has a motive.' },
  { title: 'Crooked House', genre: 'Mystery', desc: 'The death of a wealthy patriarch throws suspicion on every member of his eccentric family in this twisting Agatha Christie classic.' },
  { title: 'The Thursday Murder Club', genre: 'Mystery', desc: 'Four retirees in a British village meet weekly to investigate cold cases, until a real murder lands in their midst.' },
  { title: 'The Woman in the Window', genre: 'Mystery', desc: 'An agoraphobic woman spying on her neighbors believes she witnesses a crime, but no one believes her account of what she saw.' },

  // Thriller (12 books)
  { title: 'The Da Vinci Code', genre: 'Thriller', desc: 'A symbologist and a cryptologist follow clues in Leonardo da Vinci\'s paintings to uncover a secret that could shake Christianity to its foundations.' },
  { title: 'Angels & Demons', genre: 'Thriller', desc: 'Robert Langdon races against time through Rome to stop a deadly Illuminati plot against the Vatican during a papal conclave.' },
  { title: 'The Girl on the Train', genre: 'Thriller', desc: 'A woman who takes the same train every day becomes entangled in a missing persons investigation after witnessing something shocking.' },
  { title: 'The Bourne Identity', genre: 'Thriller', desc: 'An amnesiac man pulled from the sea discovers he possesses deadly skills and must uncover his true identity while being hunted.' },
  { title: 'Inferno', genre: 'Thriller', desc: 'Robert Langdon wakes up in a Florence hospital with amnesia and must decode Dante-inspired clues to prevent a global biological catastrophe.' },
  { title: 'The Hunt for Red October', genre: 'Thriller', desc: 'A Soviet submarine captain attempts to defect to the United States with his country\'s most advanced nuclear submarine.' },
  { title: 'The Pelican Brief', genre: 'Thriller', desc: 'A law student\'s legal brief about the assassination of two Supreme Court justices puts her in the crosshairs of powerful conspirators.' },
  { title: 'Digital Fortress', genre: 'Thriller', desc: 'When a code-breaking supercomputer encounters an unbreakable code, a cryptographer must unravel a conspiracy threatening national security.' },
  { title: 'The Firm', genre: 'Thriller', desc: 'A young lawyer discovers his prestigious Memphis law firm is a front for money laundering and must find a way to escape its deadly grip.' },
  { title: 'The Client', genre: 'Thriller', desc: 'An eleven-year-old boy who witnessed a lawyer\'s suicide becomes the target of both the FBI and the Mafia for what he knows.' },
  { title: 'Deception Point', genre: 'Thriller', desc: 'A NASA discovery under Arctic ice threatens to decide a presidential election, but a White House intelligence analyst uncovers a deadly fraud.' },
  { title: 'Origin', genre: 'Thriller', desc: 'Robert Langdon travels to Spain\'s Guggenheim Museum for a shocking discovery that will answer two of humanity\'s most fundamental questions.' },

  // Romance (7 books)
  { title: 'Pride and Prejudice', genre: 'Romance', desc: 'Elizabeth Bennet and Mr. Darcy navigate misunderstandings, pride, and social expectations in one of literature\'s most beloved romances.' },
  { title: 'Love in the Time of Cholera', genre: 'Romance', desc: 'A man waits fifty-one years, nine months, and four days to declare his love again, proving that true passion defies time.' },
  { title: 'The Notebook', genre: 'Romance', desc: 'An elderly man reads to a woman with Alzheimer\'s from a notebook, recounting their epic love story that began one magical summer.' },
  { title: 'Atonement', genre: 'Romance', desc: 'A young girl\'s false accusation destroys the love between her older sister and a childhood friend, with consequences that echo across decades.' },
  { title: 'The Time Traveler\'s Wife', genre: 'Romance', desc: 'A librarian with a genetic disorder that causes him to time travel unpredictably must maintain a relationship with the love of his life.' },
  { title: 'Normal People', genre: 'Romance', desc: 'Two Irish teenagers from different backgrounds forge an intense connection that follows them through university and into adulthood.' },
  { title: 'The Sun Also Rises', genre: 'Romance', desc: 'A group of disillusioned expatriates travel from Paris to Pamplona, grappling with lost love and the aftermath of World War I.' },

  // Self-Help (12 books)
  { title: 'Atomic Habits', genre: 'Self-Help', desc: 'James Clear reveals how tiny changes in habits can lead to remarkable results, offering a proven framework for improving every day.' },
  { title: 'The 48 Laws of Power', genre: 'Self-Help', desc: 'Robert Greene distills three thousand years of history into 48 essential laws of power, strategy, and self-preservation.' },
  { title: 'The Subtle Art of Not Giving a F*ck', genre: 'Self-Help', desc: 'Mark Manson argues that improving our lives depends on choosing what to care about, embracing limitations, and accepting life\'s struggles.' },
  { title: 'The 7 Habits of Highly Effective People', genre: 'Self-Help', desc: 'Stephen Covey presents a principle-centered approach, providing a step-by-step pathway for living with fairness, integrity, and dignity.' },
  { title: 'Rich Dad Poor Dad', genre: 'Self-Help', desc: 'Robert Kiyosaki shares the financial lessons he learned from two father figures, challenging conventional beliefs about money and investing.' },
  { title: 'How to Win Friends and Influence People', genre: 'Self-Help', desc: 'Dale Carnegie\'s timeless guide to building relationships, winning people over, and becoming a more effective communicator.' },
  { title: 'Think and Grow Rich', genre: 'Self-Help', desc: 'Napoleon Hill distills the success principles of the wealthiest Americans into actionable steps for achieving personal and financial goals.' },
  { title: 'The Power of Now', genre: 'Self-Help', desc: 'Eckhart Tolle guides readers toward a life of presence and mindfulness, freeing themselves from past regrets and future anxieties.' },
  { title: 'Mindset: The New Psychology of Success', genre: 'Self-Help', desc: 'Carol Dweck reveals how adopting a "growth mindset" over a "fixed mindset" can transform learning, relationships, and career success.' },
  { title: 'Grit: The Power of Passion and Perseverance', genre: 'Self-Help', desc: 'Angela Duckworth argues that grit—a combination of passion and persistence—matters more than talent in achieving long-term success.' },
  { title: 'Deep Work', genre: 'Self-Help', desc: 'Cal Newport presents rules for focused success in a distracted world, arguing that deep concentration is the new competitive advantage.' },
  { title: 'The Laws of Human Nature', genre: 'Self-Help', desc: 'Robert Greene draws on historical examples to decode human behavior patterns, helping readers master social dynamics and self-awareness.' },
];

// ──────────────────────────────────────────────────────────────
// HELPER FUNCTIONS
// ──────────────────────────────────────────────────────────────

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function generateISBN() {
  // Generate a realistic ISBN-13 starting with 978
  const prefix = '978';
  const group = String(Math.floor(Math.random() * 2)); // 0 or 1
  const publisher = String(Math.floor(Math.random() * 90000) + 10000);
  const title = String(Math.floor(Math.random() * 900) + 100);
  const body = prefix + group + publisher + title;
  // Calculate check digit
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(body[i]) * (i % 2 === 0 ? 1 : 3);
  }
  const check = (10 - (sum % 10)) % 10;
  return body + check;
}

function randomDate(startDays, endDays) {
  // Returns a date between startDays and endDays from now
  // Negative values = past, positive = future
  const date = new Date();
  const range = endDays - startDays;
  date.setDate(date.getDate() + startDays + Math.floor(Math.random() * range));
  date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
  return date;
}

// ──────────────────────────────────────────────────────────────
// MAIN SEEDER
// ──────────────────────────────────────────────────────────────

const seedData = async () => {
  try {
    // Clear existing data
    await Author.deleteMany();
    await Book.deleteMany();
    await Student.deleteMany();
    await LibraryAttendant.deleteMany();
    console.log('✓ Previous data cleared');

    // ─────────────────────────────────────
    // 1. Create Library Attendants (2 staff)
    // ─────────────────────────────────────
    const attendants = await LibraryAttendant.create([
      { name: 'John Okafor', staffId: 'STAFF001', password: 'password123' },
      { name: 'Amina Bello', staffId: 'STAFF002', password: 'password123' }
    ]);
    console.log(`✓ Created ${attendants.length} library attendants`);

    // ─────────────────────────────────────
    // 2. Create 50 Authors (realistic)
    // ─────────────────────────────────────
    const createdAuthors = await Author.insertMany(authorsList);
    console.log(`✓ Created ${createdAuthors.length} authors`);

    // ─────────────────────────────────────
    // 3. Create 200 Students (realistic)
    // ─────────────────────────────────────
    const studentData = [];
    const usedEmails = new Set();
    const usedNames = new Set();
    
    for (let i = 0; i < 200; i++) {
      let firstName, lastName, email;
      
      // Generate unique name + email combos
      do {
        firstName = randomElement(firstNames);
        lastName = randomElement(lastNames);
        email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@school.edu`;
      } while (usedEmails.has(email));
      
      usedEmails.add(email);

      studentData.push({
        name: `${firstName} ${lastName}`,
        email: email,
        studentId: `STU${String(i + 1).padStart(3, '0')}`,
        password: 'student123'
      });
    }
    const createdStudents = await Student.create(studentData);
    console.log(`✓ Created ${createdStudents.length} students`);

    // ─────────────────────────────────────
    // 4. Create 150 Books
    // ─────────────────────────────────────
    // Shuffle and pick 150 from templates
    const selectedBooks = shuffleArray(bookTemplates).slice(0, 150);
    
    // If we have fewer than 150 templates, duplicate some with variations
    while (selectedBooks.length < 150) {
      const original = randomElement(bookTemplates);
      selectedBooks.push({
        title: `${original.title} (Special Edition)`,
        genre: original.genre,
        desc: original.desc
      });
    }

    const bookData = [];
    let highRatingCount = 0;

    for (let i = 0; i < 150; i++) {
      const template = selectedBooks[i];
      
      // 70% single author, 30% multiple authors
      const isSingleAuthor = Math.random() < 0.7;
      const bookAuthors = [];
      
      if (isSingleAuthor) {
        bookAuthors.push(randomElement(createdAuthors)._id);
      } else {
        // 2 or 3 authors (no duplicates)
        const numAuthors = Math.floor(Math.random() * 2) + 2;
        const shuffledAuthors = shuffleArray(createdAuthors);
        for (let j = 0; j < Math.min(numAuthors, shuffledAuthors.length); j++) {
          bookAuthors.push(shuffledAuthors[j]._id);
        }
      }

      // Ratings: ~65%+ should be above 6.5
      let rating;
      if (i < 105) {
        // First ~105 books (70%) get high ratings (6.5 - 10)
        rating = parseFloat((Math.random() * 3.5 + 6.5).toFixed(1));
        if (rating > 10) rating = 10;
        highRatingCount++;
      } else {
        // Remaining 45 books (30%) get lower ratings (1 - 6.4)
        rating = parseFloat((Math.random() * 5.4 + 1).toFixed(1));
      }

      // Published year: most between 1950-2024
      const publishedYear = Math.floor(Math.random() * 74) + 1950;

      bookData.push({
        title: template.title,
        isbn: generateISBN(),
        authors: bookAuthors,
        description: template.desc,
        genre: template.genre,
        publishedYear: publishedYear,
        rating: rating,
        status: 'IN'
      });
    }

    const createdBooks = await Book.insertMany(bookData);
    console.log(`✓ Created ${createdBooks.length} books (${highRatingCount} with ratings above 6.5)`);

    // ─────────────────────────────────────
    // 5. Issue exactly 45 books to 45 different students
    // ─────────────────────────────────────
    const numToBorrow = 45;
    const shuffledBooks = shuffleArray([...createdBooks]);
    const booksToBorrow = shuffledBooks.slice(0, numToBorrow);

    // Pick 45 unique students to borrow books
    const shuffledStudents = shuffleArray([...createdStudents]);
    const borrowingStudents = shuffledStudents.slice(0, numToBorrow);

    let borrowedCount = 0;
    for (let i = 0; i < booksToBorrow.length; i++) {
      const book = booksToBorrow[i];
      const student = borrowingStudents[i]; // Each student borrows one book
      const attendant = randomElement(attendants);
      
      // Borrowed date: Random within the last 10 days
      const borrowedAt = randomDate(-10, 0);
      
      // Return date: 4 to 14 days AFTER borrowedAt
      const returnDate = new Date(borrowedAt);
      returnDate.setDate(returnDate.getDate() + Math.floor(Math.random() * 11) + 4); 

      await Book.findByIdAndUpdate(book._id, {
        status: 'OUT',
        borrowedBy: student._id,
        issuedBy: attendant._id,
        borrowedAt: borrowedAt,
        returnDate: returnDate
      });
      borrowedCount++;
    }
    console.log(`✓ Issued ${borrowedCount} books with random dates (borrowedAt: last 10 days, returnDate: +4-14 days)`);

    // ─────────────────────────────────────
    // SUMMARY
    // ─────────────────────────────────────
    const finalOutCount = await Book.countDocuments({ status: 'OUT' });
    const finalInCount = await Book.countDocuments({ status: 'IN' });
    
    console.log('\n════════════════════════════════════════');
    console.log('  DATABASE SEEDED SUCCESSFULLY!');
    console.log('════════════════════════════════════════');
    console.log(`  Authors:        ${createdAuthors.length}`);
    console.log(`  Students:       ${createdStudents.length}`);
    console.log(`  Books:          ${createdBooks.length}`);
    console.log(`  Attendants:     ${attendants.length}`);
    console.log(`  Books OUT:      ${finalOutCount}`);
    console.log(`  Books IN:       ${finalInCount}`);
    console.log('════════════════════════════════════════');
    console.log('\n📌 Connect MongoDB Compass to: mongodb://localhost:27017/library_db');
    console.log('📌 Login credentials: staffId: STAFF001, password: password123\n');

    process.exit();
  } catch (err) {
    console.error('❌ Seeder Error:', err);
    process.exit(1);
  }
};

seedData();
