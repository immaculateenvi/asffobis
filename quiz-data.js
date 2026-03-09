// Quiz questions for each chapter
const quizQuestions = [
    // Study 1 - Salvation
    [
        { question: "What is the main consequence of sin according to Romans 3:23?", options: ["We become rich", "We fall short of God's glory", "We gain wisdom", "We become stronger"], correct: 1 },
        { question: "According to Acts 26:18, salvation includes:", options: ["Political power", "Opening of our eyes", "Wealth accumulation", "Fame"], correct: 1 },
        { question: "What did Jesus come to save us from?", options: ["Poverty", "Sickness", "Our sins", "Hard work"], correct: 2 },
        { question: "According to Ephesians 2:8, salvation is:", options: ["By works", "By being good", "A gift from God", "By church attendance"], correct: 2 },
        { question: "Who needs salvation?", options: ["Only bad people", "All human beings", "Only adults", "Only church members"], correct: 1 },
        { question: "What is the result of sin according to Romans 6:23?", options: ["Happiness", "Death", "Success", "Long life"], correct: 1 },
        { question: "According to 1 John 1:8, if we say we have no sin:", options: ["We are perfect", "We deceive ourselves", "We are holy", "We are saved"], correct: 1 },
        { question: "What did Jesus come to do according to Matthew 1:21?", options: ["Judge the world", "Save from sins", "Condemn sinners", "Destroy the law"], correct: 1 },
        { question: "According to John 3:36, whoever believes in the Son has:", options: ["Earthly riches", "Eternal life", "Perfect health", "Worldly fame"], correct: 1 },
        { question: "What does Proverbs 28:13 say about confessing sins?", options: ["It's optional", "We will obtain mercy", "It's shameful", "It's unnecessary"], correct: 1 }
    ],
    
    // Study 2 - Assurance of Salvation
    [
        { question: "According to 1 John 5:13, why was this written?", options: ["To make us rich", "To know we have eternal life", "To gain followers", "To start a church"], correct: 1 },
        { question: "What is the basis for assurance of salvation?", options: ["Feelings", "Good works", "Word of God", "Church attendance"], correct: 2 },
        { question: "According to Romans 8:16, who bears witness with our spirit?", options: ["Angels", "Pastors", "The Holy Spirit", "Our parents"], correct: 2 },
        { question: "Can salvation be lost?", options: ["No, never", "Yes, if we live carelessly", "Only God knows", "Only if we sin big"], correct: 1 },
        { question: "What is restitution?", options: ["Going to church", "Returning what was taken", "Praying daily", "Reading Bible"], correct: 1 },
        { question: "According to Luke 19:8, Zacchaeus did:", options: ["Gave away half his goods", "Built a church", "Became a pastor", "Left town"], correct: 0 },
        { question: "What did the believers do in Acts 19:19?", options: ["Bought houses", "Burned magic books", "Went on vacation", "Started a business"], correct: 1 },
        { question: "According to Hebrews 2:1-3, how shall we escape if we neglect salvation?", options: ["Easily", "By being good", "We won't escape", "By church membership"], correct: 2 },
        { question: "What accompanies the witness of the Spirit?", options: ["Fear", "Doubt", "Peace", "Confusion"], correct: 2 },
        { question: "According to Proverbs 28:13, what obtains mercy?", options: ["Good works", "Confession and forsaking sin", "Church attendance", "Bible knowledge"], correct: 1 }
    ],
    
    // Study 3 - Reality of New Birth
    [
        { question: "According to 1 Thessalonians 5:23, man consists of:", options: ["Body and soul", "Spirit, soul and body", "Mind and body", "Heart and mind"], correct: 1 },
        { question: "What happens when a person is in Christ (2 Cor 5:17)?", options: ["He becomes religious", "He becomes a new creature", "He joins church", "He gets rich"], correct: 1 },
        { question: "According to Colossians 1:14, we have:", options: ["Wealth", "Redemption", "Fame", "Power"], correct: 1 },
        { question: "What does Romans 8:1 say about those in Christ?", options: ["They are rich", "No condemnation", "They are perfect", "They never sin"], correct: 1 },
        { question: "According to 2 Corinthians 5:21, we are made:", options: ["Rich", "Righteous", "Famous", "Powerful"], correct: 1 },
        { question: "What does John 1:12 say believers become?", options: ["Church members", "Children of God", "Pastors", "Angels"], correct: 1 },
        { question: "According to 1 John 5:11-13, believers have:", options: ["Earthly life", "Eternal life", "Good health", "Wealth"], correct: 1 },
        { question: "What authority do believers have over Satan (Luke 10:19)?", options: ["None", "Limited", "Complete authority", "Only in church"], correct: 2 },
        { question: "According to Romans 12:3, God has given every believer:", options: ["Money", "The measure of faith", "A house", "A car"], correct: 1 },
        { question: "What does Ephesians 1:20-23 say about Christ's position?", options: ["He is seated", "He is far above all rule", "He is on earth", "He is in tomb"], correct: 1 }
    ],
    
    // Study 4 - Burning the Bridge
    [
        { question: "What does it mean to 'burn the bridge'?", options: ["Destroy property", "Cut off from old life", "Build a church", "Travel"], correct: 1 },
        { question: "According to 2 Corinthians 5:17, a new creature:", options: ["Keeps old friends", "Old things passed away", "Stays the same", "Gets rich"], correct: 1 },
        { question: "Is holiness compulsory for Christians?", options: ["No", "Yes", "Only for pastors", "Only on Sundays"], correct: 1 },
        { question: "According to 1 Peter 1:15-16, we should be:", options: ["Wealthy", "Famous", "Holy", "Educated"], correct: 2 },
        { question: "What does Amos 3:3 say about walking together?", options: ["They must agree", "They must be rich", "They must be family", "They must be friends"], correct: 0 },
        { question: "According to 2 Corinthians 6:14, believers should not be:", options: ["Unequally yoked", "Happy", "Prayerful", "Generous"], correct: 0 },
        { question: "How should Christians dress according to 1 Timothy 2:9?", options: ["Expensively", "Modestly", "Casually", "Formally"], correct: 1 },
        { question: "According to Ephesians 4:29, what should not proceed from our mouth?", options: ["Prayers", "Praise", "Corrupt words", "Truth"], correct: 2 },
        { question: "What does Proverbs 13:20 say about walking with wise?", options: ["Becomes poor", "Becomes wise", "Becomes fool", "Becomes rich"], correct: 1 },
        { question: "According to 1 John 2:15-17, we should not love:", options: ["God", "The world", "Family", "Church"], correct: 1 }
    ],
    
    // Study 5 - Personal Walk with God
    [
        { question: "Who can walk with God?", options: ["Only pastors", "Anyone born again", "Only adults", "Only apostles"], correct: 1 },
        { question: "According to Amos 3:3, can two walk together if not agreed?", options: ["Yes", "No", "Maybe", "Sometimes"], correct: 1 },
        { question: "What is required for successful walk with God?", options: ["Money", "Education", "Sincerity", "Popularity"], correct: 2 },
        { question: "According to Hebrews 11:6, God is a:", options: ["Judge", "Rewarder", "Punisher", "Observer"], correct: 1 },
        { question: "What does John 4:24 say about God?", options: ["He is spirit", "He is man", "He is angel", "He is force"], correct: 0 },
        { question: "According to Psalm 103:7, God made known His ways to:", options: ["Pharaoh", "Moses", "David", "Abraham"], correct: 1 },
        { question: "What is the reward of walking with God?", options: ["Wealth", "Fame", "Becoming like Him", "Power"], correct: 2 },
        { question: "According to Hebrews 5:13-14, mature Christians can handle:", options: ["Money", "Strong meat", "Power", "Fame"], correct: 1 },
        { question: "What does John 15:7 promise those in Christ?", options: ["Prayers answered", "Wealth", "Sickness", "Poverty"], correct: 0 },
        { question: "According to Psalm 119:105, God's word is a:", options: ["Sword", "Lamp", "Shield", "Crown"], correct: 1 }
    ],
    
    // Study 6 - Fellowship with One Another
    [
        { question: "According to Hebrews 10:25, we should not forsake:", options: ["Church building", "Assembling together", "Prayer", "Fasting"], correct: 1 },
        { question: "What is the purpose of fellowship with God?", options: ["To get rich", "To walk in light", "To be famous", "To travel"], correct: 1 },
        { question: "According to 1 John 1:7, fellowship with God:", options: ["Makes us rich", "Cleanses from sin", "Gives power", "Makes us popular"], correct: 1 },
        { question: "What does Proverbs 27:17 say about iron?", options: ["It rusts", "It sharpens iron", "It breaks", "It melts"], correct: 1 },
        { question: "According to Malachi 3:16-17, God remembers:", options: ["Sinners", "Those who fear Him", "The rich", "The powerful"], correct: 1 },
        { question: "What does James 5:16 encourage believers to do?", options: ["Confess faults", "Hide sins", "Judge others", "Condemn"], correct: 0 },
        { question: "According to 1 Corinthians 12:20-27, believers are:", options: ["Separate", "One body", "Independent", "Competitors"], correct: 1 },
        { question: "What does 1 John 4:21 command?", options: ["Love God only", "Love one another", "Love money", "Love self"], correct: 1 },
        { question: "According to Acts 2:47, who did the Lord add to the church?", options: ["The rich", "The saved", "The powerful", "The educated"], correct: 1 },
        { question: "What does Psalm 133:1 say about brethren dwelling together?", options: ["It's impossible", "It's good and pleasant", "It's boring", "It's unnecessary"], correct: 1 }
    ],
    
    // Study 7 - The Holy Spirit
    [
        { question: "Who is the Holy Spirit?", options: ["A force", "Third person of Godhead", "An angel", "A feeling"], correct: 1 },
        { question: "According to Acts 5:3-4, lying to Holy Spirit is lying to:", options: ["Men", "Angels", "God", "Church"], correct: 2 },
        { question: "Who authored the Bible according to 2 Peter 1:21?", options: ["Men", "Angels", "Holy Spirit", "Prophets"], correct: 2 },
        { question: "What is the Holy Spirit called in John 14:16?", options: ["Comforter", "Teacher", "Guide", "Helper"], correct: 0 },
        { question: "According to Romans 8:26, the Spirit helps our:", options: ["Weaknesses", "Finances", "Health", "Relationships"], correct: 0 },
        { question: "Can the Holy Spirit be grieved?", options: ["No", "Yes", "Maybe", "Only in heaven"], correct: 1 },
        { question: "According to Ephesians 1:13-14, the Spirit is our:", options: ["Seal", "Reward", "Prize", "Gift"], correct: 0 },
        { question: "What is the fruit of the Spirit in Galatians 5:22-23?", options: ["Wealth", "Fame", "Love", "Power"], correct: 2 },
        { question: "How many gifts of the Spirit are listed in 1 Corinthians 12?", options: ["3", "7", "9", "12"], correct: 2 },
        { question: "According to Acts 1:8, receiving power enables us to be:", options: ["Rich", "Witnesses", "Famous", "Strong"], correct: 1 }
    ],
    
    // Study 8 - Soul Winning
    [
        { question: "What is the Great Commission according to Matthew 28:19?", options: ["Build churches", "Make disciples", "Collect offering", "Pray"], correct: 1 },
        { question: "Why should we win souls according to John 3:16?", options: ["For church growth", "Because of God's love", "For money", "For fame"], correct: 1 },
        { question: "According to Romans 10:14, how will they hear?", options: ["Through dreams", "Without a preacher", "Through angels", "Through nature"], correct: 1 },
        { question: "What did Jesus come to do according to Luke 19:10?", options: ["Judge", "Seek and save lost", "Condemn", "Rule"], correct: 1 },
        { question: "According to 2 Corinthians 5:18-19, we have received the ministry of:", options: ["Reconciliation", "Judgment", "Prosperity", "Healing"], correct: 0 },
        { question: "What is our message according to 1 Corinthians 15:1-4?", options: ["Prosperity", "The Gospel", "Prophecy", "Healing"], correct: 1 },
        { question: "According to Romans 1:16, the Gospel is the power of God unto:", options: ["Wealth", "Salvation", "Health", "Wisdom"], correct: 1 },
        { question: "What is the reward for soul winners in Daniel 12:3?", options: ["Wealth", "Shine as stars", "Fame", "Power"], correct: 1 },
        { question: "According to Proverbs 11:30, he who wins souls is:", options: ["Rich", "Wise", "Powerful", "Famous"], correct: 1 },
        { question: "What did Paul say in 1 Corinthians 9:16 about preaching?", options: ["It's optional", "Necessity laid on me", "For money", "For fame"], correct: 1 }
    ],
    
    // Study 9 - Kingdom Financial Plan
    [
        { question: "What is the tithe according to Malachi 3:10?", options: ["5%", "10%", "20%", "Freewill"], correct: 1 },
        { question: "Where should tithe be brought?", options: ["Anywhere", "Storehouse", "Home", "Bank"], correct: 1 },
        { question: "According to Malachi 3:8-9, not paying tithe is:", options: ["Optional", "Robbing God", "Smart", "Wise"], correct: 1 },
        { question: "How should we give according to 2 Corinthians 9:7?", options: ["Grudgingly", "Cheerfully", "Sadly", "Under compulsion"], correct: 1 },
        { question: "What does Proverbs 11:25 say about the generous soul?", options: ["Will be poor", "Will be made rich", "Will be sick", "Will be alone"], correct: 1 },
        { question: "According to Luke 6:38, give and it shall be:", options: ["Taken", "Given to you", "Lost", "Forgotten"], correct: 1 },
        { question: "What happened to Ananias and Sapphira in Acts 5?", options: ["Got rich", "Died", "Promoted", "Blessed"], correct: 1 },
        { question: "According to Philippians 4:19, God shall supply:", options: ["Wants", "Needs", "Desires", "Luxuries"], correct: 1 },
        { question: "What does 3 John 2 say God wishes above all?", options: ["Wealth", "Prosperity and health", "Fame", "Power"], correct: 1 },
        { question: "According to Proverbs 3:9-10, honoring God with wealth brings:", options: ["Poverty", "Barns filled", "Sickness", "Loss"], correct: 1 }
    ],
    
    // Study 10 - Christian Stewardship
    [
        { question: "According to Romans 12:1, we should present our bodies as:", options: ["Living sacrifice", "Dead sacrifice", "Gift", "Offering"], correct: 0 },
        { question: "Why must Christians serve God according to Deuteronomy 10:20?", options: ["It's optional", "It's a commandment", "For money", "For fame"], correct: 1 },
        { question: "According to Joshua 24:15, choose you this day whom you will:", options: ["Serve", "Follow", "Obey", "Honor"], correct: 0 },
        { question: "What is the reward of service according to Exodus 23:25?", options: ["Sickness", "Blessing", "Poverty", "Death"], correct: 1 },
        { question: "According to Ephesians 6:7, how should we serve?", options: ["Grudgingly", "As unto the Lord", "For money", "For recognition"], correct: 1 },
        { question: "What are ministry gifts in Ephesians 4:11?", options: ["Money, houses", "Apostles, prophets", "Cars, lands", "Food, clothes"], correct: 1 },
        { question: "According to 1 Peter 4:10, we should use our gifts to:", options: ["Serve one another", "Get rich", "Be famous", "Travel"], correct: 0 },
        { question: "What does Matthew 5:13 call believers?", options: ["Light", "Salt", "City", "Candle"], correct: 1 },
        { question: "According to Colossians 3:23, work heartily as unto:", options: ["Men", "The Lord", "Boss", "Family"], correct: 1 },
        { question: "What is the memory verse for this study?", options: ["John 3:16", "Romans 12:11", "Psalm 23", "Isaiah 53"], correct: 1 }
    ]
];