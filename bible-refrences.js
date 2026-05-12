// Bible references used in each study chapter
const bibleReferences = {
    0: [  // Study 1 - Salvation
        { ref: "John 3:16-18", description: "God's love and salvation through belief" },
        { ref: "Isaiah 53:4-5", description: "Prophecy of Christ bearing our sins" },
        { ref: "Luke 3:6", description: "All flesh shall see salvation" },
        { ref: "Matthew 1:21", description: "Jesus saves His people from sins" },
        { ref: "Romans 3:23", description: "All have sinned" },
        { ref: "Romans 5:12", description: "Sin entered through one man" },
        { ref: "Romans 6:23", description: "Wages of sin vs free gift of God" },
        { ref: "Ephesians 2:8", description: "Saved by grace through faith" },
        { ref: "Acts 4:12", description: "No other name for salvation" }
    ],
    1: [  // Study 2 - Assurance of Salvation
        { ref: "1 John 5:10-13", description: "Knowing we have eternal life" },
        { ref: "Romans 8:16", description: "Spirit bears witness with our spirit" },
        { ref: "John 5:24", description: "Passed from death to life" },
        { ref: "John 6:37", description: "Jesus will never cast out believers" },
        { ref: "Romans 10:11-13", description: "Everyone who believes will not be ashamed" },
        { ref: "Proverbs 28:13", description: "Confession and forsaking sin" }
    ],
    2: [  // Study 3 - New Birth
        { ref: "2 Corinthians 5:17", description: "New creation in Christ" },
        { ref: "John 3:5-7", description: "Born of water and Spirit" },
        { ref: "Romans 8:1", description: "No condemnation for those in Christ" },
        { ref: "Ephesians 2:8-10", description: "Created for good works" },
        { ref: "1 John 5:11-13", description: "Eternal life in the Son" },
        { ref: "Luke 10:19", description: "Authority over the enemy" },
        { ref: "Galatians 5:22-23", description: "Fruit of the Spirit" }
    ],
    3: [  // Study 4 - Burning the Bridge
        { ref: "Ephesians 4:17-32", description: "Put off old self, put on new" },
        { ref: "1 Peter 1:15-16", description: "Be holy as God is holy" },
        { ref: "2 Corinthians 6:14-18", description: "Unequally yoked" },
        { ref: "1 John 2:15-17", description: "Do not love the world" },
        { ref: "Amos 3:3", description: "Two cannot walk unless agreed" },
        { ref: "1 Timothy 2:9", description: "Modest apparel" },
        { ref: "Ephesians 4:29", description: "No corrupt talk" }
    ],
    4: [  // Study 5 - Personal Walk with God
        { ref: "Amos 3:3", description: "Walking together requires agreement" },
        { ref: "Hebrews 11:6", description: "God rewards those who seek Him" },
        { ref: "John 4:24", description: "Worship in spirit and truth" },
        { ref: "Psalm 119:105", description: "Word is a lamp to my feet" },
        { ref: "Matthew 6:9-13", description: "The Lord's Prayer" },
        { ref: "Mark 1:35", description: "Jesus prayed early morning" },
        { ref: "Colossians 3:23", description: "Work heartily as for the Lord" }
    ],
    5: [  // Study 6 - Fellowship with One Another
        { ref: "Hebrews 10:25", description: "Do not forsake assembling together" },
        { ref: "1 John 1:7", description: "Walking in light brings cleansing" },
        { ref: "Proverbs 27:17", description: "Iron sharpens iron" },
        { ref: "Psalm 133", description: "Unity brings blessing" },
        { ref: "James 5:16", description: "Confess faults and pray for each other" },
        { ref: "Acts 2:42-47", description: "Early church fellowship" }
    ],
    6: [  // Study 7 - The Holy Spirit
        { ref: "Acts 1:8", description: "Power to be witnesses" },
        { ref: "John 14:16-17", description: "The Comforter" },
        { ref: "Galatians 5:22-23", description: "Fruit of the Spirit" },
        { ref: "1 Corinthians 12:1-11", description: "Gifts of the Spirit" },
        { ref: "Acts 2:4", description: "Baptism of the Holy Spirit" },
        { ref: "Romans 8:26", description: "Spirit helps in prayer" },
        { ref: "Ephesians 4:30", description: "Do not grieve the Spirit" }
    ],
    7: [  // Study 8 - Soul Winning
        { ref: "Matthew 28:19-20", description: "The Great Commission" },
        { ref: "Mark 16:15", description: "Preach to every creature" },
        { ref: "Romans 10:14-15", description: "How shall they hear?" },
        { ref: "Acts 1:8", description: "Witnesses to the ends of the earth" },
        { ref: "1 Corinthians 9:16", description: "Woe if I don't preach" },
        { ref: "Daniel 12:3", description: "Soul winners shine as stars" }
    ],
    8: [  // Study 9 - Kingdom Financial Plan
        { ref: "Malachi 3:8-12", description: "Tithes and offerings" },
        { ref: "2 Corinthians 9:6-7", description: "Cheerful giving" },
        { ref: "Luke 6:38", description: "Give and it shall be given" },
        { ref: "Proverbs 3:9-10", description: "Honor the Lord with wealth" },
        { ref: "Philippians 4:19", description: "God supplies all needs" },
        { ref: "Acts 5:1-9", description: "Ananias and Sapphira" }
    ],
    9: [  // Study 10 - Christian Stewardship
        { ref: "Romans 12:1", description: "Living sacrifice" },
        { ref: "Deuteronomy 10:12", description: "What God requires" },
        { ref: "Joshua 24:15", description: "Choose whom you will serve" },
        { ref: "Colossians 3:23", description: "Do all heartily as for the Lord" },
        { ref: "Ephesians 4:11-12", description: "Ministry gifts" },
        { ref: "1 Peter 4:10", description: "Use gifts to serve others" },
        { ref: "Matthew 9:37-38", description: "Harvest is plentiful" }
    ]
};

// Helper function to get references for a chapter
function getChapterReferences(chapterIndex) {
    return bibleReferences[chapterIndex] || [];
}