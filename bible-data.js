// Bible Database - Complete offline Bible references
// All Scripture quotations are from the ESV® Bible (The Holy Bible, English Standard Version®), 
// copyright 2001 by Crossway. Used by permission. All rights reserved.

const bibleDB = {
    // ========== ORIGINAL ENTRIES (from first version) ==========
    'genesis 1:26-31': '26 Then God said, “Let us make man in our image, after our likeness. And let them have dominion over the fish of the sea and over the birds of the heavens and over the livestock and over all the earth and over every creeping thing that creeps on the earth.” 27 So God created man in his own image, in the image of God he created him; male and female he created them. 28 And God blessed them. And God said to them, “Be fruitful and multiply and fill the earth and subdue it, and have dominion over the fish of the sea and over the birds of the heavens and over every living thing that moves on the earth.” 29 And God said, “Behold, I have given you every plant yielding seed that is on the face of all the earth, and every tree with seed in its fruit. You shall have them for food. 30 And to every beast of the earth and to every bird of the heavens and to everything that creeps on the earth, everything that has the breath of life, I have given every green plant for food.” And it was so. 31 And God saw everything that he had made, and behold, it was very good. And there was evening and there was morning, the sixth day.',
    
    'psalm 8:3-8': '3 When I look at your heavens, the work of your fingers, the moon and the stars, which you have set in place, 4 what is man that you are mindful of him, and the son of man that you care for him? 5 Yet you have made him a little lower than the heavenly beings and crowned him with glory and honor. 6 You have given him dominion over the works of your hands; you have put all things under his feet, 7 all sheep and oxen, and also the beasts of the field, 8 the birds of the heavens, and the fish of the sea, whatever passes along the paths of the seas.',
    
    'genesis 1:27': 'So God created man in his own image, in the image of God he created him; male and female he created them.',
    
    'genesis 3:2-6': '2 The woman said to the serpent, “We may eat fruit from the trees in the garden, 3 but God did say, ‘You must not eat fruit from the tree that is in the middle of the garden, and you must not touch it, or you will die.’” 4 “You will not certainly die,” the serpent said to the woman. 5 “For God knows that when you eat from it your eyes will be opened, and you will be like God, knowing good and evil.” 6 When the woman saw that the fruit of the tree was good for food and pleasing to the eye, and also desirable for gaining wisdom, she took some and ate it. She also gave some to her husband, who was with her, and he ate it.',
    
    'romans 3:23': 'For all have sinned and fall short of the glory of God.',
    
    'romans 5:12': 'Therefore, just as sin came into the world through one man, and death through sin, and so death spread to all men because all sinned—',
    
    'romans 5:8-10': '8 but God shows his love for us in that while we were still sinners, Christ died for us. 9 Since, therefore, we have now been justified by his blood, much more shall we be saved by him from the wrath of God. 10 For if while we were enemies we were reconciled to God by the death of his Son, much more, now that we are reconciled, shall we be saved by his life.',
    
    'romans 5:1': 'Therefore, since we have been justified by faith, we have peace with God through our Lord Jesus Christ.',
    
    'romans 5:8': 'but God shows his love for us in that while we were still sinners, Christ died for us.',
    
    'romans 5:17': 'For if, because of one man\'s trespass, death reigned through that one man, much more will those who receive the abundance of grace and the free gift of righteousness reign in life through the one man Jesus Christ.',
    
    'romans 6:11-14': '11 So you also must consider yourselves dead to sin and alive to God in Christ Jesus. 12 Let not sin therefore reign in your mortal body, to make you obey its passions. 13 Do not present your members to sin as instruments for unrighteousness, but present yourselves to God as those who have been brought from death to life, and your members to God as instruments for righteousness. 14 For sin will have no dominion over you, since you are not under law but under grace.',
    
    'romans 6:1-13': '1 What shall we say then? Are we to continue in sin that grace may abound? 2 By no means! How can we who died to sin still live in it? 3 Do you not know that all of us who have been baptized into Christ Jesus were baptized into his death? 4 We were buried therefore with him by baptism into death, in order that, just as Christ was raised from the dead by the glory of the Father, we too might walk in newness of life. 5 For if we have been united with him in a death like his, we shall certainly be united with him in a resurrection like his. 6 We know that our old self was crucified with him in order that the body of sin might be brought to nothing, so that we would no longer be enslaved to sin. 7 For one who has died has been set free from sin. 8 Now if we have died with Christ, we believe that we will also live with him. 9 We know that Christ, being raised from the dead, will never die again; death no longer has dominion over him. 10 For the death he died he died to sin, once for all, but the life he lives he lives to God. 11 So you also must consider yourselves dead to sin and alive to God in Christ Jesus. 12 Let not sin therefore reign in your mortal body, to make you obey its passions. 13 Do not present your members to sin as instruments for unrighteousness, but present yourselves to God as those who have been brought from death to life, and your members to God as instruments for righteousness.',
    
    'romans 6:16': 'Do you not know that if you present yourselves to anyone as obedient slaves, you are slaves of the one whom you obey, either of sin, which leads to death, or of obedience, which leads to righteousness?',
    
    'romans 6:23': 'For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord.',
    
    'romans 6:14': 'For sin will have no dominion over you, since you are not under law but under grace.',
    
    'romans 6:11': 'So you also must consider yourselves dead to sin and alive to God in Christ Jesus.',
    
    'romans 7:6': 'But now we are released from the law, having died to that which held us captive, so that we serve in the new way of the Spirit and not in the old way of the written code.',
    
    'romans 8:1': 'There is therefore now no condemnation for those who are in Christ Jesus.',
    
    'romans 8:6': 'For to set the mind on the flesh is death, but to set the mind on the Spirit is life and peace.',
    
    'romans 8:9': 'You, however, are not in the flesh but in the Spirit, if in fact the Spirit of God dwells in you. Anyone who does not have the Spirit of Christ does not belong to him.',
    
    'romans 8:11': 'If the Spirit of him who raised Jesus from the dead dwells in you, he who raised Christ Jesus from the dead will also give life to your mortal bodies through his Spirit who dwells in you.',
    
    'romans 8:13-16': '13 For if you live according to the flesh you will die, but if by the Spirit you put to death the deeds of the body, you will live. 14 For all who are led by the Spirit of God are sons of God. 15 For you did not receive the spirit of slavery to fall back into fear, but you have received the Spirit of adoption as sons, by whom we cry, “Abba! Father!” 16 The Spirit himself bears witness with our spirit that we are children of God.',
    
    'romans 8:14': 'For all who are led by the Spirit of God are sons of God.',
    
    'romans 8:16': 'The Spirit himself bears witness with our spirit that we are children of God.',
    
    'romans 8:26-27': '26 Likewise the Spirit helps us in our weakness. For we do not know what to pray for as we ought, but the Spirit himself intercedes for us with groanings too deep for words. 27 And he who searches hearts knows what is the mind of the Spirit, because the Spirit intercedes for the saints according to the will of God.',
    
    'romans 8:26': 'Likewise the Spirit helps us in our weakness. For we do not know what to pray for as we ought, but the Spirit himself intercedes for us with groanings too deep for words.',
    
    'romans 8:31-33': '31 What then shall we say to these things? If God is for us, who can be against us? 32 He who did not spare his own Son but gave him up for us all, how will he not also with him graciously give us all things? 33 Who shall bring any charge against God\'s elect? It is God who justifies.',
    
    'romans 10:9-10': '9 because, if you confess with your mouth that Jesus is Lord and believe in your heart that God raised him from the dead, you will be saved. 10 For with the heart one believes and is justified, and with the mouth one confesses and is saved.',
    
    'romans 10:11-13': '11 For the Scripture says, “Everyone who believes in him will not be put to shame.” 12 For there is no distinction between Jew and Greek; for the same Lord is Lord of all, bestowing his riches on all who call on him. 13 For “everyone who calls on the name of the Lord will be saved.”',
    
    'romans 10:14-15': '14 How then will they call on him in whom they have not believed? And how are they to believe in him of whom they have never heard? And how are they to hear without someone preaching? 15 And how are they to preach unless they are sent? As it is written, “How beautiful are the feet of those who preach the good news!”',
    
    'romans 10:14': 'How then will they call on him in whom they have not believed? And how are they to believe in him of whom they have never heard? And how are they to hear without someone preaching?',
    
    'romans 12:1': 'I appeal to you therefore, brothers, by the mercies of God, to present your bodies as a living sacrifice, holy and acceptable to God, which is your spiritual worship.',
    
    'romans 12:3': 'For by the grace given to me I say to everyone among you not to think of himself more highly than he ought to think, but to think with sober judgment, each according to the measure of faith that God has assigned.',
    
    'romans 12:11': 'Do not be slothful in zeal, be fervent in spirit, serve the Lord.',
    
    'romans 14:4': 'Who are you to pass judgment on the servant of another? It is before his own master that he stands or falls. And he will be upheld, for the Lord is able to make him stand.',
    
    'romans 14:12': 'So then each of us will give an account of himself to God.',
    
    'romans 15:13': 'May the God of hope fill you with all joy and peace in believing, so that by the power of the Holy Spirit you may abound in hope.',
    
    '1 corinthians 1:30': 'And because of him you are in Christ Jesus, who became to us wisdom from God, righteousness and sanctification and redemption.',
    
    '1 corinthians 2:10-11': '10 these things God has revealed to us through the Spirit. For the Spirit searches everything, even the depths of God. 11 For who knows a person\'s thoughts except the spirit of that person, which is in him? So also no one comprehends the thoughts of God except the Spirit of God.',
    
    '1 corinthians 6:18-20': '18 Flee from sexual immorality. Every other sin a person commits is outside the body, but the sexually immoral person sins against his own body. 19 Or do you not know that your body is a temple of the Holy Spirit within you, whom you have from God? You are not your own, 20 for you were bought with a price. So glorify God in your body.',
    
    '1 corinthians 9:16-23': '16 For if I preach the gospel, that gives me no ground for boasting. For necessity is laid upon me. Woe to me if I do not preach the gospel! 17 For if I do this of my own will, I have a reward, but if not of my own will, I am still entrusted with a stewardship. 18 What then is my reward? That in my preaching I may present the gospel free of charge, so as not to make full use of my right in the gospel. 19 For though I am free from all, I have made myself a servant to all, that I might win more of them. 20 To the Jews I became as a Jew, in order to win Jews. To those under the law I became as one under the law (though not being myself under the law) that I might win those under the law. 21 To those outside the law I became as one outside the law (not being outside the law of God but under the law of Christ) that I might win those outside the law. 22 To the weak I became weak, that I might win the weak. I have become all things to all people, that by all means I might save some. 23 I do it all for the sake of the gospel, that I may share with them in its blessings.',
    
    '1 corinthians 9:16': 'For if I preach the gospel, that gives me no ground for boasting. For necessity is laid upon me. Woe to me if I do not preach the gospel!',
    
    '1 corinthians 10:23': '“All things are lawful,” but not all things are helpful. “All things are lawful,” but not all things build up.',
    
    '1 corinthians 12:1-11': '1 Now concerning spiritual gifts, brothers, I do not want you to be uninformed. 2 You know that when you were pagans you were led astray to mute idols, however you were led. 3 Therefore I want you to understand that no one speaking in the Spirit of God ever says “Jesus is accursed!” and no one can say “Jesus is Lord” except in the Holy Spirit. 4 Now there are varieties of gifts, but the same Spirit; 5 and there are varieties of service, but the same Lord; 6 and there are varieties of activities, but it is the same God who empowers them all in everyone. 7 To each is given the manifestation of the Spirit for the common good. 8 For to one is given through the Spirit the utterance of wisdom, and to another the utterance of knowledge according to the same Spirit, 9 to another faith by the same Spirit, to another gifts of healing by the one Spirit, 10 to another the working of miracles, to another prophecy, to another the ability to distinguish between spirits, to another various kinds of tongues, to another the interpretation of tongues. 11 All these are empowered by one and the same Spirit, who apportions to each one individually as he wills.',
    
    '1 corinthians 12:8-10': '8 For to one is given through the Spirit the utterance of wisdom, and to another the utterance of knowledge according to the same Spirit, 9 to another faith by the same Spirit, to another gifts of healing by the one Spirit, 10 to another the working of miracles, to another prophecy, to another the ability to distinguish between spirits, to another various kinds of tongues, to another the interpretation of tongues.',
    
    '1 corinthians 12:10': 'to another the working of miracles, to another prophecy, to another the ability to distinguish between spirits, to another various kinds of tongues, to another the interpretation of tongues.',
    
    '1 corinthians 12:20-27': '20 As it is, there are many parts, yet one body. 21 The eye cannot say to the hand, “I have no need of you,” nor again the head to the feet, “I have no need of you.” 22 On the contrary, the parts of the body that seem to be weaker are indispensable, 23 and on those parts of the body that we think less honorable we bestow the greater honor, and our unpresentable parts are treated with greater modesty, 24 which our more presentable parts do not require. But God has so composed the body, giving greater honor to the part that lacked it, 25 that there may be no division in the body, but that the members may have the same care for one another. 26 If one member suffers, all suffer together; if one member is honored, all rejoice together. 27 Now you are the body of Christ and individually members of it.',
    
    '1 corinthians 12:27-28': '27 Now you are the body of Christ and individually members of it. 28 And God has appointed in the church first apostles, second prophets, third teachers, then miracles, then gifts of healing, helping, administrating, and various kinds of tongues.',
    
    '1 corinthians 12:31': 'But earnestly desire the higher gifts. And I will show you a still more excellent way.',
    
    '1 corinthians 13:1-2': '1 If I speak in the tongues of men and of angels, but have not love, I am a noisy gong or a clanging cymbal. 2 And if I have prophetic powers, and understand all mysteries and all knowledge, and if I have all faith, so as to remove mountains, but have not love, I am nothing.',
    
    '1 corinthians 14:1-4': '1 Pursue love, and earnestly desire the spiritual gifts, especially that you may prophesy. 2 For one who speaks in a tongue speaks not to men but to God; for no one understands him, but he utters mysteries in the Spirit. 3 On the other hand, the one who prophesies speaks to people for their upbuilding and encouragement and consolation. 4 The one who speaks in a tongue builds up himself, but the one who prophesies builds up the church.',
    
    '1 corinthians 14:2': 'For one who speaks in a tongue speaks not to men but to God; for no one understands him, but he utters mysteries in the Spirit.',
    
    '1 corinthians 14:3-5': '3 On the other hand, the one who prophesies speaks to people for their upbuilding and encouragement and consolation. 4 The one who speaks in a tongue builds up himself, but the one who prophesies builds up the church. 5 Now I want you all to speak in tongues, but even more to prophesy. The one who prophesies is greater than the one who speaks in tongues, unless someone interprets, so that the church may be built up.',
    
    '1 corinthians 14:4': 'The one who speaks in a tongue builds up himself, but the one who prophesies builds up the church.',
    
    '1 corinthians 14:15': 'What am I to do? I will pray with my spirit, but I will pray with my mind also; I will sing praise with my spirit, but I will sing with my mind also.',
    
    '1 corinthians 14:32': 'and the spirits of prophets are subject to prophets.',
    
    '1 corinthians 15:1-4': '1 Now I would remind you, brothers, of the gospel I preached to you, which you received, in which you stand, 2 and by which you are being saved, if you hold fast to the word I preached to you—unless you believed in vain. 3 For I delivered to you as of first importance what I also received: that Christ died for our sins in accordance with the Scriptures, 4 that he was buried, that he was raised on the third day in accordance with the Scriptures.',
    
    '1 corinthians 15:33-34': '33 Do not be deceived: “Bad company ruins good morals.” 34 Wake up from your drunken stupor, as is right, and do not go on sinning. For some have no knowledge of God. I say this to your shame.',
    
    '1 corinthians 15:55-57': '55 “O death, where is your victory? O death, where is your sting?” 56 The sting of death is sin, and the power of sin is the law. 57 But thanks be to God, who gives us the victory through our Lord Jesus Christ.',
    
    '1 corinthians 15:58': 'Therefore, my beloved brothers, be steadfast, immovable, always abounding in the work of the Lord, knowing that in the Lord your labor is not in vain.',
    
    '2 corinthians 1:3': 'Blessed be the God and Father of our Lord Jesus Christ, the Father of mercies and God of all comfort.',
    
    '2 corinthians 3:18': 'And we all, with unveiled face, beholding the glory of the Lord, are being transformed into the same image from one degree of glory to another. For this comes from the Lord who is the Spirit.',
    
    '2 corinthians 4:4': 'In their case the god of this world has blinded the minds of the unbelievers, to keep them from seeing the light of the gospel of the glory of Christ, who is the image of God.',
    
    '2 corinthians 5:10-11': '10 For we must all appear before the judgment seat of Christ, so that each one may receive what is due for what he has done in the body, whether good or evil. 11 Therefore, knowing the fear of the Lord, we persuade others. But what we are is known to God, and I hope it is known also to your conscience.',
    
    '2 corinthians 5:14-18': '14 For the love of Christ controls us, because we have concluded this: that one has died for all, therefore all have died; 15 and he died for all, that those who live might no longer live for themselves but for him who for their sake died and was raised. 16 From now on, therefore, we regard no one according to the flesh. Even though we once regarded Christ according to the flesh, we regard him thus no longer. 17 Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come. 18 All this is from God, who through Christ reconciled us to himself and gave us the ministry of reconciliation.',
    
    '2 corinthians 5:15': 'and he died for all, that those who live might no longer live for themselves but for him who for their sake died and was raised.',
    
    '2 corinthians 5:17': 'Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come.',
    
    '2 corinthians 5:18-19': '18 All this is from God, who through Christ reconciled us to himself and gave us the ministry of reconciliation; 19 that is, in Christ God was reconciling the world to himself, not counting their trespasses against them, and entrusting to us the message of reconciliation.',
    
    '2 corinthians 5:21': 'For our sake he made him to be sin who knew no sin, so that in him we might become the righteousness of God.',
    
    '2 corinthians 6:2': 'For he says, “In a favorable time I listened to you, and in a day of salvation I have helped you.” Behold, now is the favorable time; behold, now is the day of salvation.',
    
    '2 corinthians 6:6-14': '6 by purity, knowledge, patience, kindness, the Holy Spirit, genuine love; 7 by truthful speech, and the power of God; with the weapons of righteousness for the right hand and for the left; 8 through honor and dishonor, through slander and praise. We are treated as impostors, and yet are true; 9 as unknown, and yet well known; as dying, and behold, we live; as punished, and yet not killed; 10 as sorrowful, yet always rejoicing; as poor, yet making many rich; as having nothing, yet possessing everything. 11 We have spoken freely to you, Corinthians; our heart is wide open. 12 You are not restricted by us, but you are restricted in your own affections. 13 In return (I speak as to children) widen your hearts also. 14 Do not be unequally yoked with unbelievers. For what partnership has righteousness with lawlessness? Or what fellowship has light with darkness?',
    
    '2 corinthians 6:14-18': '14 Do not be unequally yoked with unbelievers. For what partnership has righteousness with lawlessness? Or what fellowship has light with darkness? 15 What accord has Christ with Belial? Or what portion does a believer share with an unbeliever? 16 What agreement has the temple of God with idols? For we are the temple of the living God; as God said, “I will make my dwelling among them and walk among them, and I will be their God, and they shall be my people. 17 Therefore go out from their midst, and be separate from them, says the Lord, and touch no unclean thing; then I will welcome you, 18 and I will be a father to you, and you shall be sons and daughters to me, says the Lord Almighty.”',
    
    '2 corinthians 6:14': 'Do not be unequally yoked with unbelievers. For what partnership has righteousness with lawlessness? Or what fellowship has light with darkness?',
    
    '2 corinthians 9:6': 'The point is this: whoever sows sparingly will also reap sparingly, and whoever sows bountifully will also reap bountifully.',
    
    '2 corinthians 9:7': 'Each one must give as he has decided in his heart, not reluctantly or under compulsion, for God loves a cheerful giver.',
    
    '2 corinthians 12:12': 'The signs of a true apostle were performed among you with utmost patience, with signs and wonders and mighty works.',
    
    '2 corinthians 13:14': 'The grace of the Lord Jesus Christ and the love of God and the fellowship of the Holy Spirit be with you all.',
    
    'galatians 3:13-14': '13 Christ redeemed us from the curse of the law by becoming a curse for us—for it is written, “Cursed is everyone who is hanged on a tree”— 14 so that in Christ Jesus the blessing of Abraham might come to the Gentiles, so that we might receive the promised Spirit through faith.',
    
    'galatians 4:6': 'And because you are sons, God has sent the Spirit of his Son into our hearts, crying, “Abba! Father!”',
    
    'galatians 4:18': 'It is always good to be zealous in a good thing, and not only when I am present with you.',
    
    'galatians 5:1': 'For freedom Christ has set us free; stand firm therefore, and do not submit again to a yoke of slavery.',
    
    'galatians 5:5': 'For through the Spirit, by faith, we ourselves eagerly wait for the hope of righteousness.',
    
    'galatians 5:16-18': '16 But I say, walk by the Spirit, and you will not gratify the desires of the flesh. 17 For the desires of the flesh are against the Spirit, and the desires of the Spirit are against the flesh, for these are opposed to each other, to keep you from doing the things you want to do. 18 But if you are led by the Spirit, you are not under the law.',
    
    'galatians 5:16': 'But I say, walk by the Spirit, and you will not gratify the desires of the flesh.',
    
    'galatians 5:19-21': '19 Now the works of the flesh are evident: sexual immorality, impurity, sensuality, 20 idolatry, sorcery, enmity, strife, jealousy, fits of anger, rivalries, dissensions, divisions, 21 envy, drunkenness, orgies, and things like these. I warn you, as I warned you before, that those who do such things will not inherit the kingdom of God.',
    
    'galatians 5:22-23': '22 But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, 23 gentleness, self-control; against such things there is no law.',
    
    'galatians 5:22-26': '22 But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, 23 gentleness, self-control; against such things there is no law. 24 And those who belong to Christ Jesus have crucified the flesh with its passions and desires. 25 If we live by the Spirit, let us also keep in step with the Spirit. 26 Let us not become conceited, provoking one another, envying one another.',
    
    'galatians 6:10': 'So then, as we have opportunity, let us do good to everyone, and especially to those who are of the household of faith.',
    
    'ephesians 1:13-14': '13 In him you also, when you heard the word of truth, the gospel of your salvation, and believed in him, were sealed with the promised Holy Spirit, 14 who is the guarantee of our inheritance until we acquire possession of it, to the praise of his glory.',
    
    'ephesians 1:13': 'In him you also, when you heard the word of truth, the gospel of your salvation, and believed in him, were sealed with the promised Holy Spirit,',
    
    'ephesians 1:17': 'that the God of our Lord Jesus Christ, the Father of glory, may give you the Spirit of wisdom and of revelation in the knowledge of him,',
    
    'ephesians 1:20-23': '20 that he worked in Christ when he raised him from the dead and seated him at his right hand in the heavenly places, 21 far above all rule and authority and power and dominion, and above every name that is named, not only in this age but also in the one to come. 22 And he put all things under his feet and gave him as head over all things to the church, 23 which is his body, the fullness of him who fills all in all.',
    
    'ephesians 2:6': 'and raised us up with him and seated us with him in the heavenly places in Christ Jesus,',
    
    'ephesians 2:8-9': '8 For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, 9 not a result of works, so that no one may boast.',
    
    'ephesians 2:8': 'For by grace you have been saved through faith. And this is not your own doing; it is the gift of God,',
    
    'ephesians 2:10': 'For we are his workmanship, created in Christ Jesus for good works, which God prepared beforehand, that we should walk in them.',
    
    'ephesians 2:18': 'For through him we both have access in one Spirit to the Father.',
    
    'ephesians 3:16-17': '16 that according to the riches of his glory he may grant you to be strengthened with power through his Spirit in your inner being, 17 so that Christ may dwell in your hearts through faith—that you, being rooted and grounded in love,',
    
    'ephesians 3:16': 'that according to the riches of his glory he may grant you to be strengthened with power through his Spirit in your inner being,',
    
    'ephesians 3:19': 'and to know the love of Christ that surpasses knowledge, that you may be filled with all the fullness of God.',
    
    'ephesians 4:11-14': '11 And he gave the apostles, the prophets, the evangelists, the shepherds and teachers, 12 to equip the saints for the work of ministry, for building up the body of Christ, 13 until we all attain to the unity of the faith and of the knowledge of the Son of God, to mature manhood, to the measure of the stature of the fullness of Christ, 14 so that we may no longer be children, tossed to and fro by the waves and carried about by every wind of doctrine, by human cunning, by craftiness in deceitful schemes.',
    
    'ephesians 4:11': 'And he gave the apostles, the prophets, the evangelists, the shepherds and teachers,',
    
    'ephesians 4:16': 'from whom the whole body, joined and held together by every joint with which it is equipped, when each part is working properly, makes the body grow so that it builds itself up in love.',
    
    'ephesians 4:17-32': '17 Now this I say and testify in the Lord, that you must no longer walk as the Gentiles do, in the futility of their minds. 18 They are darkened in their understanding, alienated from the life of God because of the ignorance that is in them, due to their hardness of heart. 19 They have become callous and have given themselves up to sensuality, greedy to practice every kind of impurity. 20 But that is not the way you learned Christ!— 21 assuming that you have heard about him and were taught in him, as the truth is in Jesus, 22 to put off your old self, which belongs to your former manner of life and is corrupt through deceitful desires, 23 and to be renewed in the spirit of your minds, 24 and to put on the new self, created after the likeness of God in true righteousness and holiness. 25 Therefore, having put away falsehood, let each one of you speak the truth with his neighbor, for we are members one of another. 26 Be angry and do not sin; do not let the sun go down on your anger, 27 and give no opportunity to the devil. 28 Let the thief no longer steal, but rather let him labor, doing honest work with his own hands, so that he may have something to share with anyone in need. 29 Let no corrupting talk come out of your mouths, but only such as is good for building up, as fits the occasion, that it may give grace to those who hear. 30 And do not grieve the Holy Spirit of God, by whom you were sealed for the day of redemption. 31 Let all bitterness and wrath and anger and clamor and slander be put away from you, along with all malice. 32 Be kind to one another, tenderhearted, forgiving one another, as God in Christ forgave you.',
    
    'ephesians 4:17-19': '17 Now this I say and testify in the Lord, that you must no longer walk as the Gentiles do, in the futility of their minds. 18 They are darkened in their understanding, alienated from the life of God because of the ignorance that is in them, due to their hardness of heart. 19 They have become callous and have given themselves up to sensuality, greedy to practice every kind of impurity.',
    
    'ephesians 4:20-24': '20 But that is not the way you learned Christ!— 21 assuming that you have heard about him and were taught in him, as the truth is in Jesus, 22 to put off your old self, which belongs to your former manner of life and is corrupt through deceitful desires, 23 and to be renewed in the spirit of your minds, 24 and to put on the new self, created after the likeness of God in true righteousness and holiness.',
    
    'ephesians 4:22-24': '22 to put off your old self, which belongs to your former manner of life and is corrupt through deceitful desires, 23 and to be renewed in the spirit of your minds, 24 and to put on the new self, created after the likeness of God in true righteousness and holiness.',
    
    'ephesians 4:24': 'and to put on the new self, created after the likeness of God in true righteousness and holiness.',
    
    'ephesians 4:25-32': '25 Therefore, having put away falsehood, let each one of you speak the truth with his neighbor, for we are members one of another. 26 Be angry and do not sin; do not let the sun go down on your anger, 27 and give no opportunity to the devil. 28 Let the thief no longer steal, but rather let him labor, doing honest work with his own hands, so that he may have something to share with anyone in need. 29 Let no corrupting talk come out of your mouths, but only such as is good for building up, as fits the occasion, that it may give grace to those who hear. 30 And do not grieve the Holy Spirit of God, by whom you were sealed for the day of redemption. 31 Let all bitterness and wrath and anger and clamor and slander be put away from you, along with all malice. 32 Be kind to one another, tenderhearted, forgiving one another, as God in Christ forgave you.',
    
    'ephesians 4:29': 'Let no corrupting talk come out of your mouths, but only such as is good for building up, as fits the occasion, that it may give grace to those who hear.',
    
    'ephesians 4:30': 'And do not grieve the Holy Spirit of God, by whom you were sealed for the day of redemption.',
    
    'ephesians 5:9': '(for the fruit of light is found in all that is good and right and true),',
    
    'ephesians 5:18': 'And do not get drunk with wine, for that is debauchery, but be filled with the Spirit,',
    
    'ephesians 6:7': 'rendering service with a good will as to the Lord and not to man,',
    
    'philippians 1:6': 'And I am sure of this, that he who began a good work in you will bring it to completion at the day of Jesus Christ.',
    
    'philippians 2:1-5': '1 So if there is any encouragement in Christ, any comfort from love, any participation in the Spirit, any affection and sympathy, 2 complete my joy by being of the same mind, having the same love, being in full accord and of one mind. 3 Do nothing from selfish ambition or conceit, but in humility count others more significant than yourselves. 4 Let each of you look not only to his own interests, but also to the interests of others. 5 Have this mind among yourselves, which is yours in Christ Jesus,',
    
    'philippians 2:5': 'Have this mind among yourselves, which is yours in Christ Jesus,',
    
    'philippians 2:12': 'Therefore, my beloved, as you have always obeyed, so now, not only as in my presence but much more in my absence, work out your own salvation with fear and trembling,',
    
    'philippians 3:3': 'For we are the circumcision, who worship by the Spirit of God and glory in Christ Jesus and put no confidence in the flesh—',
    
    'philippians 3:9': 'and be found in him, not having a righteousness of my own that comes from the law, but that which comes through faith in Christ, the righteousness from God that depends on faith—',
    
    'philippians 4:5': 'Let your reasonableness be known to everyone. The Lord is at hand;',
    
    'philippians 4:8': 'Finally, brothers, whatever is true, whatever is honorable, whatever is just, whatever is pure, whatever is lovely, whatever is commendable, if there is any excellence, if there is anything worthy of praise, think about these things.',
    
    'philippians 4:13': 'I can do all things through him who strengthens me.',
    
    'philippians 4:19': 'And my God will supply every need of yours according to his riches in glory in Christ Jesus.',
    
    'colossians 1:3': 'We always thank God, the Father of our Lord Jesus Christ, when we pray for you,',
    
    'colossians 1:13-14': '13 He has delivered us from the domain of darkness and transferred us to the kingdom of his beloved Son, 14 in whom we have redemption, the forgiveness of sins.',
    
    'colossians 1:14': 'in whom we have redemption, the forgiveness of sins.',
    
    'colossians 2:6-7': '6 Therefore, as you received Christ Jesus the Lord, so walk in him, 7 rooted and built up in him and established in the faith, just as you were taught, abounding in thanksgiving.',
    
    'colossians 2:13-14': '13 And you, who were dead in your trespasses and the uncircumcision of your flesh, God made alive together with him, having forgiven us all our trespasses, 14 by canceling the record of debt that stood against us with its legal demands. This he set aside, nailing it to the cross.',
    
    'colossians 3:1-14': '1 If then you have been raised with Christ, seek the things that are above, where Christ is, seated at the right hand of God. 2 Set your minds on things that are above, not on things that are on earth. 3 For you have died, and your life is hidden with Christ in God. 4 When Christ who is your life appears, then you also will appear with him in glory. 5 Put to death therefore what is earthly in you: sexual immorality, impurity, passion, evil desire, and covetousness, which is idolatry. 6 On account of these the wrath of God is coming. 7 In these you too once walked, when you were living in them. 8 But now you must put them all away: anger, wrath, malice, slander, and obscene talk from your mouth. 9 Do not lie to one another, seeing that you have put off the old self with its practices 10 and have put on the new self, which is being renewed in knowledge after the image of its creator. 11 Here there is not Greek and Jew, circumcised and uncircumcised, barbarian, Scythian, slave, free; but Christ is all, and in all. 12 Put on then, as God\'s chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience, 13 bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive. 14 And above all these put on love, which binds everything together in perfect harmony.',
    
    'colossians 3:1-17': '1 If then you have been raised with Christ, seek the things that are above, where Christ is, seated at the right hand of God. 2 Set your minds on things that are above, not on things that are on earth. 3 For you have died, and your life is hidden with Christ in God. 4 When Christ who is your life appears, then you also will appear with him in glory. 5 Put to death therefore what is earthly in you: sexual immorality, impurity, passion, evil desire, and covetousness, which is idolatry. 6 On account of these the wrath of God is coming. 7 In these you too once walked, when you were living in them. 8 But now you must put them all away: anger, wrath, malice, slander, and obscene talk from your mouth. 9 Do not lie to one another, seeing that you have put off the old self with its practices 10 and have put on the new self, which is being renewed in knowledge after the image of its creator. 11 Here there is not Greek and Jew, circumcised and uncircumcised, barbarian, Scythian, slave, free; but Christ is all, and in all. 12 Put on then, as God\'s chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience, 13 bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive. 14 And above all these put on love, which binds everything together in perfect harmony. 15 And let the peace of Christ rule in your hearts, to which indeed you were called in one body. And be thankful. 16 Let the word of Christ dwell in you richly, teaching and admonishing one another in all wisdom, singing psalms and hymns and spiritual songs, with thankfulness in your hearts to God. 17 And whatever you do, in word or deed, do everything in the name of the Lord Jesus, giving thanks to God the Father through him.',
    
    'colossians 3:15': 'And let the peace of Christ rule in your hearts, to which indeed you were called in one body. And be thankful.',
    
    'colossians 3:23': 'Whatever you do, work heartily, as for the Lord and not for men,',
    
    '1 thessalonians 4:3': 'For this is the will of God, your sanctification: that you abstain from sexual immorality;',
    
    '1 thessalonians 4:7': 'For God has not called us for impurity, but in holiness.',
    
    '1 thessalonians 5:17': 'pray without ceasing,',
    
    '1 thessalonians 5:23': 'Now may the God of peace himself sanctify you completely, and may your whole spirit and soul and body be kept blameless at the coming of our Lord Jesus Christ.',
    
    '2 thessalonians 2:13': 'But we ought always to give thanks to God for you, brothers beloved by the Lord, because God chose you as the firstfruits to be saved, through sanctification by the Spirit and belief in the truth.',
    
    '2 thessalonians 3:3': 'But the Lord is faithful. He will establish you and guard you against the evil one.',
    
    '1 timothy 1:3-6': '3 As I urged you when I was going to Macedonia, remain at Ephesus so that you may charge certain persons not to teach any different doctrine, 4 nor to devote themselves to myths and endless genealogies, which promote speculations rather than the stewardship from God that is by faith. 5 The aim of our charge is love that issues from a pure heart and a good conscience and a sincere faith. 6 Certain persons, by swerving from these, have wandered away into vain discussion,',
    
    '1 timothy 2:4-6': '4 who desires all people to be saved and to come to the knowledge of the truth. 5 For there is one God, and there is one mediator between God and men, the man Christ Jesus, 6 who gave himself as a ransom for all, which is the testimony given at the proper time.',
    
    '1 timothy 2:9-10': '9 likewise also that women should adorn themselves in respectable apparel, with modesty and self-control, not with braided hair and gold or pearls or costly attire, 10 but with what is proper for women who profess godliness—with good works.',
    
    '1 timothy 2:9': 'likewise also that women should adorn themselves in respectable apparel, with modesty and self-control, not with braided hair and gold or pearls or costly attire,',
    
    '1 timothy 3:16': 'Great indeed, we confess, is the mystery of godliness: He was manifested in the flesh, vindicated by the Spirit, seen by angels, proclaimed among the nations, believed on in the world, taken up in glory.',
    
    '1 timothy 4:1': 'Now the Spirit expressly says that in later times some will depart from the faith by devoting themselves to deceitful spirits and teachings of demons,',
    
    '1 timothy 4:8': 'for while bodily training is of some value, godliness is of value in every way, as it holds promise for the present life and also for the life to come.',
    
    '1 timothy 6:10': 'For the love of money is a root of all kinds of evils. It is through this craving that some have wandered away from the faith and pierced themselves with many pangs.',
    
    '1 timothy 6:17-18': '17 As for the rich in this present age, charge them not to be haughty, nor to set their hopes on the uncertainty of riches, but on God, who richly provides us with everything to enjoy. 18 They are to do good, to be rich in good works, to be generous and ready to share,',
    
    '2 timothy 2:15': 'Do your best to present yourself to God as one approved, a worker who has no need to be ashamed, rightly handling the word of truth.',
    
    '2 timothy 2:16': 'But avoid irreverent babble, for it will lead people into more and more ungodliness,',
    
    '2 timothy 2:19-21': '19 But God\'s firm foundation stands, bearing this seal: “The Lord knows those who are his,” and, “Let everyone who names the name of the Lord depart from iniquity.” 20 Now in a great house there are not only vessels of gold and silver but also of wood and clay, some for honorable use, some for dishonorable. 21 Therefore, if anyone cleanses himself from what is dishonorable, he will be a vessel for honorable use, set apart as holy, useful to the master of the house, ready for every good work.',
    
    '2 timothy 2:22-24': '22 So flee youthful passions and pursue righteousness, faith, love, and peace, along with those who call on the Lord from a pure heart. 23 Have nothing to do with foolish, ignorant controversies; you know that they breed quarrels. 24 And the Lord\'s servant must not be quarrelsome but kind to everyone, able to teach, patiently enduring evil,',
    
    '2 timothy 3:16': 'All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness.',
    
    '2 timothy 4:1-3': '1 I charge you in the presence of God and of Christ Jesus, who is to judge the living and the dead, and by his appearing and his kingdom: 2 preach the word; be ready in season and out of season; reprove, rebuke, and exhort, with complete patience and teaching. 3 For the time is coming when people will not endure sound teaching, but having itching ears they will accumulate for themselves teachers to suit their own passions,',
    
    'titus 2:11-12': '11 For the grace of God has appeared, bringing salvation for all people, 12 training us to renounce ungodliness and worldly passions, and to live self-controlled, upright, and godly lives in the present age,',
    
    'titus 3:5-7': '5 he saved us, not because of works done by us in righteousness, but according to his own mercy, by the washing of regeneration and renewal of the Holy Spirit, 6 whom he poured out on us richly through Jesus Christ our Savior, 7 so that being justified by his grace we might become heirs according to the hope of eternal life.',
    
    'philemon 1:6': 'and I pray that the sharing of your faith may become effective for the full knowledge of every good thing that is in us for the sake of Christ.',
    
    'hebrews 1:13-14': '13 And to which of the angels has he ever said, “Sit at my right hand until I make your enemies a footstool for your feet”? 14 Are they not all ministering spirits sent out to serve for the sake of those who are to inherit salvation?',
    
    'hebrews 2:1-3': '1 Therefore we must pay much closer attention to what we have heard, lest we drift away from it. 2 For since the message declared by angels proved to be reliable, and every transgression or disobedience received a just retribution, 3 how shall we escape if we neglect such a great salvation? It was declared at first by the Lord, and it was attested to us by those who heard,',
    
    'hebrews 5:4': 'And no one takes this honor for himself, but only when called by God, just as Aaron was.',
    
    'hebrews 5:13-14': '13 for everyone who lives on milk is unskilled in the word of righteousness, since he is a child. 14 But solid food is for the mature, for those who have their powers of discernment trained by constant practice to distinguish good from evil.',
    
    'hebrews 6:10': 'For God is not unjust so as to overlook your work and the love that you have shown for his name in serving the saints, as you still do.',
    
    'hebrews 9:22': 'Indeed, under the law almost everything is purified with blood, and without the shedding of blood there is no forgiveness of sins.',
    
    'hebrews 10:1-4': '1 For since the law has but a shadow of the good things to come instead of the true form of these realities, it can never, by the same sacrifices that are continually offered every year, make perfect those who draw near. 2 Otherwise, would they not have ceased to be offered, since the worshipers, having once been cleansed, would no longer have any consciousness of sins? 3 But in these sacrifices there is a reminder of sins every year. 4 For it is impossible for the blood of bulls and goats to take away sins.',
    
    'hebrews 10:16-22': '16 “This is the covenant that I will make with them after those days, declares the Lord: I will put my laws on their hearts, and write them on their minds,” 17 then he adds, “I will remember their sins and their lawless deeds no more.” 18 Where there is forgiveness of these, there is no longer any offering for sin. 19 Therefore, brothers, since we have confidence to enter the holy places by the blood of Jesus, 20 by the new and living way that he opened for us through the curtain, that is, through his flesh, 21 and since we have a great priest over the house of God, 22 let us draw near with a true heart in full assurance of faith, with our hearts sprinkled clean from an evil conscience and our bodies washed with pure water.',
    
    'hebrews 10:17': 'then he adds, “I will remember their sins and their lawless deeds no more.”',
    
    'hebrews 10:24-27': '24 And let us consider how to stir up one another to love and good works, 25 not neglecting to meet together, as is the habit of some, but encouraging one another, and all the more as you see the Day drawing near. 26 For if we go on sinning deliberately after receiving the knowledge of the truth, there no longer remains a sacrifice for sins, 27 but a fearful expectation of judgment, and a fury of fire that will consume the adversaries.',
    
    'hebrews 10:24': 'And let us consider how to stir up one another to love and good works,',
    
    'hebrews 10:25': 'not neglecting to meet together, as is the habit of some, but encouraging one another, and all the more as you see the Day drawing near.',
    
    'hebrews 11:1': 'Now faith is the assurance of things hoped for, the conviction of things not seen.',
    
    'hebrews 11:5-6': '5 By faith Enoch was taken up so that he should not see death, and he was not found, because God had taken him. Now before he was taken he was commended as having pleased God. 6 And without faith it is impossible to please him, for whoever would draw near to God must believe that he exists and that he rewards those who seek him.',
    
    'hebrews 11:6': 'And without faith it is impossible to please him, for whoever would draw near to God must believe that he exists and that he rewards those who seek him.',
    
    'hebrews 12:1-2': '1 Therefore, since we are surrounded by so great a cloud of witnesses, let us also lay aside every weight, and sin which clings so closely, and let us run with endurance the race that is set before us, 2 looking to Jesus, the founder and perfecter of our faith, who for the joy that was set before him endured the cross, despising the shame, and is seated at the right hand of the throne of God.',
    
    'hebrews 12:14': 'Strive for peace with everyone, and for the holiness without which no one will see the Lord.',
    
    'hebrews 12:16-17': '16 that no one is sexually immoral or unholy like Esau, who sold his birthright for a single meal. 17 For you know that afterward, when he desired to inherit the blessing, he was rejected, for he found no chance to repent, though he sought it with tears.',
    
    'hebrews 12:22-24': '22 But you have come to Mount Zion and to the city of the living God, the heavenly Jerusalem, and to innumerable angels in festal gathering, 23 and to the assembly of the firstborn who are enrolled in heaven, and to God, the judge of all, and to the spirits of the righteous made perfect, 24 and to Jesus, the mediator of a new covenant, and to the sprinkled blood that speaks a better word than the blood of Abel.',
    
    'hebrews 13:8': 'Jesus Christ is the same yesterday and today and forever.',
    
    'hebrews 13:17': 'Obey your leaders and submit to them, for they are keeping watch over your souls, as those who will have to give an account. Let them do this with joy and not with groaning, for that would be of no advantage to you.',
    
    'james 1:17': 'Every good gift and every perfect gift is from above, coming down from the Father of lights, with whom there is no variation or shadow due to change.',
    
    'james 4:7': 'Submit yourselves therefore to God. Resist the devil, and he will flee from you.',
    
    'james 5:16': 'Therefore, confess your sins to one another and pray for one another, that you may be healed. The prayer of a righteous person has great power as it is working.',
    
    'james 5:20': 'let him know that whoever brings back a sinner from his wandering will save his soul from death and will cover a multitude of sins.',
    
    '1 peter 1:3-4': '3 Blessed be the God and Father of our Lord Jesus Christ! According to his great mercy, he has caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead, 4 to an inheritance that is imperishable, undefiled, and unfading, kept in heaven for you,',
    
    '1 peter 1:4': 'to an inheritance that is imperishable, undefiled, and unfading, kept in heaven for you,',
    
    '1 peter 1:14-16': '14 As obedient children, do not be conformed to the passions of your former ignorance, 15 but as he who called you is holy, you also be holy in all your conduct, 16 since it is written, “You shall be holy, for I am holy.”',
    
    '1 peter 1:15-16': '15 but as he who called you is holy, you also be holy in all your conduct, 16 since it is written, “You shall be holy, for I am holy.”',
    
    '1 peter 1:22': 'Having purified your souls by your obedience to the truth for a sincere brotherly love, love one another earnestly from a pure heart,',
    
    '1 peter 2:24': 'He himself bore our sins in his body on the tree, that we might die to sin and live to righteousness. By his wounds you have been healed.',
    
    '1 peter 3:1-3': '1 Likewise, wives, be subject to your own husbands, so that even if some do not obey the word, they may be won without a word by the conduct of their wives, 2 when they see your respectful and pure conduct. 3 Do not let your adorning be external—the braiding of hair and the putting on of gold jewelry, or the clothing you wear—',
    
    '1 peter 3:3-4': '3 Do not let your adorning be external—the braiding of hair and the putting on of gold jewelry, or the clothing you wear— 4 but let your adorning be the hidden person of the heart with the imperishable beauty of a gentle and quiet spirit, which in God\'s sight is very precious.',
    
    '1 peter 3:20': 'because they formerly did not obey, when God\'s patience waited in the days of Noah, while the ark was being prepared, in which a few, that is, eight persons, were brought safely through water.',
    
    '1 peter 4:10': 'As each has received a gift, use it to serve one another, as good stewards of God\'s varied grace:',
    
    '2 peter 1:4': 'by which he has granted to us his precious and very great promises, so that through them you may become partakers of the divine nature, having escaped from the corruption that is in the world because of sinful desire.',
    
    '2 peter 1:5-8': '5 For this very reason, make every effort to supplement your faith with virtue, and virtue with knowledge, 6 and knowledge with self-control, and self-control with steadfastness, and steadfastness with godliness, 7 and godliness with brotherly affection, and brotherly affection with love. 8 For if these qualities are yours and are increasing, they keep you from being ineffective or unfruitful in the knowledge of our Lord Jesus Christ.',
    
    '2 peter 1:21': 'For no prophecy was ever produced by the will of man, but men spoke from God as they were carried along by the Holy Spirit.',
    
    '1 john 1:3': 'that which we have seen and heard we proclaim also to you, so that you too may have fellowship with us; and indeed our fellowship is with the Father and with his Son Jesus Christ.',
    
    '1 john 1:5-10': '5 This is the message we have heard from him and proclaim to you, that God is light, and in him is no darkness at all. 6 If we say we have fellowship with him while we walk in darkness, we lie and do not practice the truth. 7 But if we walk in the light, as he is in the light, we have fellowship with one another, and the blood of Jesus his Son cleanses us from all sin. 8 If we say we have no sin, we deceive ourselves, and the truth is not in us. 9 If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness. 10 If we say we have not sinned, we make him a liar, and his word is not in us.',
    
    '1 john 1:5-7': '5 This is the message we have heard from him and proclaim to you, that God is light, and in him is no darkness at all. 6 If we say we have fellowship with him while we walk in darkness, we lie and do not practice the truth. 7 But if we walk in the light, as he is in the light, we have fellowship with one another, and the blood of Jesus his Son cleanses us from all sin.',
    
    '1 john 1:6-7': '6 If we say we have fellowship with him while we walk in darkness, we lie and do not practice the truth. 7 But if we walk in the light, as he is in the light, we have fellowship with one another, and the blood of Jesus his Son cleanses us from all sin.',
    
    '1 john 1:7': 'But if we walk in the light, as he is in the light, we have fellowship with one another, and the blood of Jesus his Son cleanses us from all sin.',
    
    '1 john 1:8-10': '8 If we say we have no sin, we deceive ourselves, and the truth is not in us. 9 If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness. 10 If we say we have not sinned, we make him a liar, and his word is not in us.',
    
    '1 john 1:8': 'If we say we have no sin, we deceive ourselves, and the truth is not in us.',
    
    '1 john 1:9-10': '9 If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness. 10 If we say we have not sinned, we make him a liar, and his word is not in us.',
    
    '1 john 1:9': 'If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness.',
    
    '1 john 2:1-2': '1 My little children, I am writing these things to you so that you may not sin. But if anyone does sin, we have an advocate with the Father, Jesus Christ the righteous. 2 He is the propitiation for our sins, and not for ours only but also for the sins of the whole world.',
    
    '1 john 2:14': 'I write to you, fathers, because you know him who is from the beginning. I write to you, young men, because you are strong, and the word of God abides in you, and you have overcome the evil one.',
    
    '1 john 2:15-17': '15 Do not love the world or the things in the world. If anyone loves the world, the love of the Father is not in him. 16 For all that is in the world—the desires of the flesh and the desires of the eyes and pride of life—is not from the Father but is from the world. 17 And the world is passing away along with its desires, but whoever does the will of God abides forever.',
    
    '1 john 2:27': 'But the anointing that you received from him abides in you, and you have no need that anyone should teach you. But as his anointing teaches you about everything, and is true, and is no lie—just as it has taught you, abide in him.',
    
    '1 john 3:1': 'See what kind of love the Father has given to us, that we should be called children of God; and so we are. The reason why the world does not know us is that it did not know him.',
    
    '1 john 3:2': 'Beloved, we are God\'s children now, and what we will be has not yet appeared; but we know that when he appears we shall be like him, because we shall see him as he is.',
    
    '1 john 3:9': 'No one born of God makes a practice of sinning, for God\'s seed abides in him; and he cannot keep on sinning, because he has been born of God.',
    
    '1 john 3:16': 'By this we know love, that he laid down his life for us, and we ought to lay down our lives for the brothers.',
    
    '1 john 4:1-3': '1 Beloved, do not believe every spirit, but test the spirits to see whether they are from God, for many false prophets have gone out into the world. 2 By this you know the Spirit of God: every spirit that confesses that Jesus Christ has come in the flesh is from God, 3 and every spirit that does not confess Jesus is not from God. This is the spirit of the antichrist, which you heard was coming and now is in the world already.',
    
    '1 john 4:4': 'Little children, you are from God and have overcome them, for he who is in you is greater than he who is in the world.',
    
    '1 john 4:13-14': '13 By this we know that we abide in him and he in us, because he has given us of his Spirit. 14 And we have seen and testify that the Father has sent his Son to be the Savior of the world.',
    
    '1 john 4:19-21': '19 We love because he first loved us. 20 If anyone says, “I love God,” and hates his brother, he is a liar; for he who does not love his brother whom he has seen cannot love God whom he has not seen. 21 And this commandment we have from him: whoever loves God must also love his brother.',
    
    '1 john 4:21': 'And this commandment we have from him: whoever loves God must also love his brother.',
    
    '1 john 5:4': 'For everyone who has been born of God overcomes the world. And this is the victory that has overcome the world—our faith.',
    
    '1 john 5:10-13': '10 Whoever believes in the Son of God has the testimony in himself. Whoever does not believe God has made him a liar, because he has not believed in the testimony that God has borne concerning his Son. 11 And this is the testimony, that God gave us eternal life, and this life is in his Son. 12 Whoever has the Son has life; whoever does not have the Son of God does not have life. 13 I write these things to you who believe in the name of the Son of God, that you may know that you have eternal life.',
    
    '1 john 5:11-13': '11 And this is the testimony, that God gave us eternal life, and this life is in his Son. 12 Whoever has the Son has life; whoever does not have the Son of God does not have life. 13 I write these things to you who believe in the name of the Son of God, that you may know that you have eternal life.',
    
    '1 john 5:13': 'I write these things to you who believe in the name of the Son of God, that you may know that you have eternal life.',
    
    '1 john 5:14': 'And this is the confidence that we have toward him, that if we ask anything according to his will he hears us.',
    
    '1 john 5:19-20': '19 We know that we are from God, and the whole world lies in the power of the evil one. 20 And we know that the Son of God has come and has given us understanding, so that we may know him who is true; and we are in him who is true, in his Son Jesus Christ. He is the true God and eternal life.',
    
    '1 john 5:19': 'We know that we are from God, and the whole world lies in the power of the evil one.',
    
    '2 john 1:8': 'Watch yourselves, so that you may not lose what we have worked for, but may win a full reward.',
    
    '3 john 1:2': 'Beloved, I pray that all may go well with you and that you may be in good health, as it goes well with your soul.',
    
    'jude 1:3-5': '3 Beloved, although I was very eager to write to you about our common salvation, I found it necessary to write appealing to you to contend for the faith that was once for all delivered to the saints. 4 For certain people have crept in unnoticed who long ago were designated for this condemnation, ungodly people, who pervert the grace of our God into sensuality and deny our only Master and Lord, Jesus Christ. 5 Now I want to remind you, although you once fully knew it, that Jesus, who saved a people out of the land of Egypt, afterward destroyed those who did not believe.',
    
    'jude 1:20': 'But you, beloved, building yourselves up in your most holy faith and praying in the Holy Spirit,',
    
    'revelation 1:5-6': '5 and from Jesus Christ the faithful witness, the firstborn of the dead, and the ruler of kings on earth. To him who loves us and has freed us from our sins by his blood 6 and made us a kingdom, priests to his God and Father, to him be glory and dominion forever and ever. Amen.',
    
    'revelation 3:20': 'Behold, I stand at the door and knock. If anyone hears my voice and opens the door, I will come in to him and eat with him, and he with me.',
    
    'revelation 4:8': 'And the four living creatures, each of them with six wings, are full of eyes all around and within, and day and night they never cease to say, “Holy, holy, holy, is the Lord God Almighty, who was and is and is to come!”',
    
    'revelation 21:8': 'But as for the cowardly, the faithless, the detestable, as for murderers, the sexually immoral, sorcerers, idolaters, and all liars, their portion will be in the lake that burns with fire and sulfur, which is the second death.”',

    // ========== ADDITIONAL VERSES FROM STUDIES (now completed with ESV text) ==========
    // Study 1
    'john 3:16-18': '16 “For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life. 17 For God did not send his Son into the world to condemn the world, but in order that the world might be saved through him. 18 Whoever believes in him is not condemned, but whoever does not believe is condemned already, because he has not believed in the name of the only Son of God.”',
    'isaiah 53:4-5': '4 Surely he has borne our griefs and carried our sorrows; yet we esteemed him stricken, smitten by God, and afflicted. 5 But he was pierced for our transgressions; he was crushed for our iniquities; upon him was the chastisement that brought us peace, and with his wounds we are healed.',
    'luke 3:6': '6 “and all flesh shall see the salvation of God.”',
    'matt 1:21': '21 “She will bear a son, and you shall call his name Jesus, for he will save his people from their sins.”',
    'john 8:34': '34 Jesus answered them, “Truly, truly, I say to you, everyone who practices sin is a slave to sin.”',
    'isaiah 54:10': '10 For the mountains may depart and the hills be removed, but my steadfast love shall not depart from you, and my covenant of peace shall not be removed,” says the Lord, who has compassion on you.',
    'acts 26:18': '18 “to open their eyes, so that they may turn from darkness to light and from the power of Satan to God, that they may receive forgiveness of sins and a place among those who are sanctified by faith in me.”',
    'acts 3:19': '19 “Repent therefore, and turn again, that your sins may be blotted out.”',
    'psalm 32:1-2': '1 Blessed is the one whose transgression is forgiven, whose sin is covered. 2 Blessed is the man against whom the Lord counts no iniquity, and in whose spirit there is no deceit.',
    'john 3:36': '36 Whoever believes in the Son has eternal life; whoever does not obey the Son shall not see life, but the wrath of God remains on him.',
    'isaiah 64:6': '6 We have all become like one who is unclean, and all our righteous deeds are like a polluted garment. We all fade like a leaf, and our iniquities, like the wind, take us away.',
    'john 8:24': '24 I told you that you would die in your sins, for unless you believe that I am he you will die in your sins.”',
    'proverbs 14:34': '34 Righteousness exalts a nation, but sin is a reproach to any people.',
    'deuteronomy 28:13-68': '13 And the Lord will make you the head and not the tail, and you shall only go up and not down, if you obey the commandments of the Lord your God, which I command you today, being careful to do them, 14 and if you do not turn aside from any of the words that I command you today, to the right hand or to the left, to go after other gods to serve them. 15 “But if you will not obey the voice of the Lord your God or be careful to do all his commandments and his statutes that I command you today, then all these curses shall come upon you and overtake you. 16 Cursed shall you be in the city, and cursed shall you be in the field. 17 Cursed shall be your basket and your kneading bowl. 18 Cursed shall be the fruit of your womb and the fruit of your ground, the increase of your herds and the young of your flock. 19 Cursed shall you be when you come in, and cursed shall you be when you go out. 20 “The Lord will send on you curses, confusion, and frustration in all that you undertake to do, until you are destroyed and perish quickly on account of the evil of your deeds, because you have forsaken me. 21 The Lord will make the pestilence stick to you until he has consumed you off the land that you are entering to take possession of it. 22 The Lord will strike you with wasting disease and with fever, inflammation and fiery heat, and with drought and with blight and with mildew. They shall pursue you until you perish. 23 And the heavens over your head shall be bronze, and the earth under you shall be iron. 24 The Lord will make the rain of your land powder. From heaven dust shall come down on you until you are destroyed. 25 “The Lord will cause you to be defeated before your enemies. You shall go out one way against them and flee seven ways before them. And you shall be a horror to all the kingdoms of the earth. 26 And your dead body shall be food for all birds of the air and for the beasts of the earth, and there shall be no one to frighten them away. 27 The Lord will strike you with the boils of Egypt, and with tumors and scabs and itch, of which you cannot be healed. 28 The Lord will strike you with madness and blindness and confusion of mind, 29 and you shall grope at noonday, as the blind grope in darkness, and you shall not prosper in your ways. And you shall be only oppressed and robbed continually, and there shall be no one to help you. 30 You shall betroth a wife, but another man shall ravish her. You shall build a house, but you shall not dwell in it. You shall plant a vineyard, but you shall not enjoy its fruit. 31 Your ox shall be slaughtered before your eyes, but you shall not eat any of it. Your donkey shall be seized before your face, but shall not be restored to you. Your sheep shall be given to your enemies, but there shall be no one to help you. 32 Your sons and your daughters shall be given to another people, while your eyes look on and fail with longing for them all day long, but you shall be helpless. 33 A nation that you have not known shall eat up the fruit of your ground and of all your labors, and you shall be only oppressed and crushed continually, 34 so that you are driven mad by the sights that your eyes see. 35 The Lord will strike you on the knees and on the legs with grievous boils of which you cannot be healed, from the sole of your foot to the crown of your head. 36 “The Lord will bring you and your king whom you set over you to a nation that neither you nor your fathers have known. And there you shall serve other gods of wood and stone. 37 And you shall become a horror, a proverb, and a byword among all the peoples where the Lord will lead you away. 38 You shall carry much seed into the field and shall gather in little, for the locust shall consume it. 39 You shall plant vineyards and dress them, but you shall neither drink of the wine nor gather the grapes, for the worm shall eat them. 40 You shall have olive trees throughout all your territory, but you shall not anoint yourself with the oil, for your olives shall drop off. 41 You shall father sons and daughters, but they shall not be yours, for they shall go into captivity. 42 The cricket shall possess all your trees and the fruit of your ground. 43 The sojourner who is among you shall rise higher and higher above you, and you shall come down lower and lower. 44 He shall lend to you, and you shall not lend to him. He shall be the head, and you shall be the tail. 45 “All these curses shall come upon you and pursue you and overtake you till you are destroyed, because you did not obey the voice of the Lord your God, to keep his commandments and his statutes that he commanded you. 46 They shall be a sign and a wonder against you and your offspring forever. 47 Because you did not serve the Lord your God with joyfulness and gladness of heart, because of the abundance of all things, 48 therefore you shall serve your enemies whom the Lord will send against you, in hunger and thirst, in nakedness, and lacking everything. And he will put a yoke of iron on your neck until he has destroyed you. 49 The Lord will bring a nation against you from far away, from the end of the earth, swooping down like the eagle, a nation whose language you do not understand, 50 a hard-faced nation who shall not respect the old or show mercy to the young. 51 It shall eat the offspring of your cattle and the fruit of your ground, until you are destroyed; it also shall not leave you grain, wine, or oil, the increase of your herds or the young of your flock, until they have caused you to perish. 52 “They shall besiege you in all your towns, until your high and fortified walls, in which you trusted, come down throughout all your land. And they shall besiege you in all your towns throughout all your land, which the Lord your God has given you. 53 And you shall eat the fruit of your womb, the flesh of your sons and daughters, whom the Lord your God has given you, in the siege and in the distress with which your enemies shall distress you. 54 The man who is the most tender and refined among you will begrudge his brother and the wife he embraces and the last of the children whom he has left, 55 giving to none of them any of the flesh of his children whom he is eating, because he has nothing left, in the siege and in the distress with which your enemy shall distress you in all your towns. 56 The most tender and refined woman among you, who would not venture to set the sole of her foot on the ground because she is so delicate and tender, will begrudge to the husband she embraces, to her son and to her daughter, 57 her afterbirth that comes out from between her feet and her children whom she bears, because lacking everything she will eat them secretly, in the siege and in the distress with which your enemy shall distress you in your towns. 58 “If you are not careful to do all the words of this law that are written in this book, that you may fear this glorious and awesome name, the Lord your God, 59 then the Lord will bring on you and your offspring extraordinary afflictions, afflictions severe and lasting, and sicknesses grievous and lasting. 60 And he will bring upon you again all the diseases of Egypt, of which you were afraid, and they shall cling to you. 61 Every sickness also and every affliction that is not recorded in the book of this law, the Lord will bring upon you, until you are destroyed. 62 Whereas you were as numerous as the stars of heaven, you shall be left few in number, because you did not obey the voice of the Lord your God. 63 And as the Lord took delight in doing you good and multiplying you, so the Lord will take delight in bringing ruin upon you and destroying you. And you shall be plucked off the land that you are entering to take possession of it. 64 “And the Lord will scatter you among all peoples, from one end of the earth to the other, and there you shall serve other gods of wood and stone, which neither you nor your fathers have known. 65 And among these nations you shall find no respite, and there shall be no resting place for the sole of your foot, but the Lord will give you there a trembling heart and failing eyes and a languishing soul. 66 Your life shall hang in doubt before you. Night and day you shall be in dread and have no assurance of your life. 67 In the morning you shall say, ‘If only it were evening!’ and at evening you shall say, ‘If only it were morning!’ because of the dread that your heart shall feel, and the sights that your eyes shall see. 68 And the Lord will bring you back in ships to Egypt, a journey that I promised that you should never make again; and there you shall offer yourselves for sale to your enemies as male and female slaves, but there will be no buyer.”',
    'matt 25:41': '41 “Then he will say to those on his left, ‘Depart from me, you cursed, into the eternal fire prepared for the devil and his angels.”',
    'psalm 9:17': '17 The wicked shall return to Sheol, all the nations that forget God.',
    'psalm 51:5': '5 Behold, I was brought forth in iniquity, and in sin did my mother conceive me.',
    'ecclesiastes 7:20': '20 Surely there is not a righteous man on earth who does good and never sins.',
    'proverbs 20:9': '9 Who can say, “I have made my heart pure; I am clean from my sin”?',
    'john 3:16': '16 “For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.”',
    'acts 4:12': '12 “And there is salvation in no one else, for there is no other name under heaven given among men by which we must be saved.”',
    'proverbs 28:13': '13 Whoever conceals his transgressions will not prosper, but he who confesses and forsakes them will obtain mercy.',

    // Study 2
    '1 john 5:10-13': '10 Whoever believes in the Son of God has the testimony in himself. Whoever does not believe God has made him a liar, because he has not believed in the testimony that God has borne concerning his Son. 11 And this is the testimony, that God gave us eternal life, and this life is in his Son. 12 Whoever has the Son has life; whoever does not have the Son of God does not have life. 13 I write these things to you who believe in the name of the Son of God, that you may know that you have eternal life.',
    'leviticus 6:1-6': '1 The Lord spoke to Moses, saying, 2 “If anyone sins and commits a breach of faith against the Lord by deceiving his neighbor in a matter of deposit or security, or through robbery, or if he has oppressed his neighbor 3 or has found something lost and lied about it, swearing falsely—in any of all the things that people do and sin thereby— 4 if he has sinned and has realized his guilt and will restore what he took by robbery or what he got by oppression or the deposit that was committed to him or the lost thing that he found 5 or anything about which he has sworn falsely, he shall restore it in full and shall add a fifth to it, and give it to him to whom it belongs on the day he realizes his guilt. 6 And he shall bring to the priest as his compensation to the Lord a ram without blemish out of the flock, or its equivalent, for a guilt offering.”',
    'acts 19:18-19': '18 Also many of those who were now believers came, confessing and divulging their practices. 19 And a number of those who had practiced magic arts brought their books together and burned them in the sight of all. And they counted the value of them and found it came to fifty thousand pieces of silver.',
    'john 5:24': '24 Truly, truly, I say to you, whoever hears my word and believes him who sent me has eternal life. He does not come into judgment, but has passed from death to life.',
    'john 6:37': '37 All that the Father gives me will come to me, and whoever comes to me I will never cast out.',
    'john 8:11': '11 She said, “No one, Lord.” And Jesus said, “Neither do I condemn you; go, and from now on sin no more.”',
    'genesis 20:2-14': '2 And Abraham said of Sarah his wife, “She is my sister.” And Abimelech king of Gerar sent and took Sarah. 3 But God came to Abimelech in a dream by night and said to him, “Behold, you are a dead man because of the woman whom you have taken, for she is a man’s wife.” 4 Now Abimelech had not approached her. So he said, “Lord, will you kill an innocent people? 5 Did he not himself say to me, ‘She is my sister’? And she herself said, ‘He is my brother.’ In the integrity of my heart and the innocence of my hands I have done this.” 6 Then God said to him in the dream, “Yes, I know that you have done this in the integrity of your heart, and it was I who kept you from sinning against me. Therefore I did not let you touch her. 7 Now then, return the man’s wife, for he is a prophet, so that he will pray for you, and you shall live. But if you do not return her, know that you shall surely die, you and all who are yours.” 8 So Abimelech rose early in the morning and called all his servants and told them all these things. And the men were very much afraid. 9 Then Abimelech called Abraham and said to him, “What have you done to us? And how have I sinned against you, that you have brought on me and my kingdom a great sin? You have done to me things that ought not to be done.” 10 And Abimelech said to Abraham, “What did you see, that you did this thing?” 11 Abraham said, “I did it because I thought, There is no fear of God at all in this place, and they will kill me because of my wife. 12 Besides, she is indeed my sister, the daughter of my father though not the daughter of my mother, and she became my wife. 13 And when God caused me to wander from my father’s house, I said to her, ‘This is the kindness you must do me: at every place to which we come, say of me, He is my brother.’” 14 Then Abimelech took sheep and oxen, and male servants and female servants, and gave them to Abraham, and returned Sarah his wife to him.',
    'luke 19:5-9': '5 And when Jesus came to the place, he looked up and said to him, “Zacchaeus, hurry and come down, for I must stay at your house today.” 6 So he hurried and came down and received him joyfully. 7 And when they saw it, they all grumbled, “He has gone in to be the guest of a man who is a sinner.” 8 And Zacchaeus stood and said to the Lord, “Behold, Lord, the half of my goods I give to the poor. And if I have defrauded anyone of anything, I restore it fourfold.” 9 And Jesus said to him, “Today salvation has come to this house, since he also is a son of Abraham.”',
    'judges 2:2-3': '2 And you shall make no covenant with the inhabitants of this land; you shall break down their altars.’ But you have not obeyed my voice. What is this you have done? 3 So now I say, I will not drive them out before you, but they shall become thorns in your sides, and their gods shall be a snare to you.”',
    'psalm 55:22': '22 Cast your burden on the Lord, and he will sustain you; he will never permit the righteous to be moved.',
    'proverbs 10:3': '3 The Lord does not let the righteous go hungry, but he thwarts the craving of the wicked.',
    'job 8:20-21': '20 “Behold, God will not reject a blameless man, nor take the hand of evildoers. 21 He will yet fill your mouth with laughter, and your lips with shouting.”',

    // Study 3
    'john 3:5-7': '5 Jesus answered, “Truly, truly, I say to you, unless one is born of water and the Spirit, he cannot enter the kingdom of God. 6 That which is born of the flesh is flesh, and that which is born of the Spirit is spirit. 7 Do not marvel that I said to you, ‘You must be born again.’”',
    'deuteronomy 28:15-16': '15 “But if you will not obey the voice of the Lord your God or be careful to do all his commandments and his statutes that I command you today, then all these curses shall come upon you and overtake you. 16 Cursed shall you be in the city, and cursed shall you be in the field.”',
    'isaiah 43:25': '25 “I, I am he who blots out your transgressions for my own sake, and I will not remember your sins.”',
    'matt 6:14-15': '14 For if you forgive others their trespasses, your heavenly Father will also forgive you, 15 but if you do not forgive others their trespasses, neither will your Father forgive your trespasses.',
    'john 3:18': '18 Whoever believes in him is not condemned, but whoever does not believe is condemned already, because he has not believed in the name of the only Son of God.',
    'john 1:12': '12 But to all who did receive him, who believed in his name, he gave the right to become children of God,',
    '1 corinthians 13': '1 If I speak in the tongues of men and of angels, but have not love, I am a noisy gong or a clanging cymbal. 2 And if I have prophetic powers, and understand all mysteries and all knowledge, and if I have all faith, so as to remove mountains, but have not love, I am nothing. 3 If I give away all I have, and if I deliver up my body to be burned, but have not love, I gain nothing. 4 Love is patient and kind; love does not envy or boast; it is not arrogant 5 or rude. It does not insist on its own way; it is not irritable or resentful; 6 it does not rejoice at wrongdoing, but rejoices with the truth. 7 Love bears all things, believes all things, hopes all things, endures all things. 8 Love never ends. As for prophecies, they will pass away; as for tongues, they will cease; as for knowledge, it will pass away. 9 For we know in part and we prophesy in part, 10 but when the perfect comes, the partial will pass away. 11 When I was a child, I spoke like a child, I thought like a child, I reasoned like a child. When I became a man, I gave up childish ways. 12 For now we see in a mirror dimly, but then face to face. Now I know in part; then I shall know fully, even as I have been fully known. 13 So now faith, hope, and love abide, these three; but the greatest of these is love.',
    'matt 22:37-40': '37 And he said to him, “You shall love the Lord your God with all your heart and with all your soul and with all your mind. 38 This is the great and first commandment. 39 And a second is like it: You shall love your neighbor as yourself. 40 On these two commandments depend all the Law and the Prophets.”',
    'john 15:12-13': '12 “This is my commandment, that you love one another as I have loved you. 13 Greater love has no one than this, that someone lay down his life for his friends.”',
    'john 10:10': '10 The thief comes only to steal and kill and destroy. I came that they may have life and have it abundantly.',
    'matt 5:14-16': '14 “You are the light of the world. A city set on a hill cannot be hidden. 15 Nor do people light a lamp and put it under a basket, but on a stand, and it gives light to all in the house. 16 In the same way, let your light shine before others, so that they may see your good works and give glory to your Father who is in heaven.”',
    'matt 5:16': '16 In the same way, let your light shine before others, so that they may see your good works and give glory to your Father who is in heaven.',
    'proverbs 12:21': '21 No ill befalls the righteous, but the wicked are filled with trouble.',
    'psalm 121': '1 I lift up my eyes to the hills. From where does my help come? 2 My help comes from the Lord, who made heaven and earth. 3 He will not let your foot be moved; he who keeps you will not slumber. 4 Behold, he who keeps Israel will neither slumber nor sleep. 5 The Lord is your keeper; the Lord is your shade on your right hand. 6 The sun shall not strike you by day, nor the moon by night. 7 The Lord will keep you from all evil; he will keep your life. 8 The Lord will keep your going out and your coming in from this time forth and forevermore.',
    'psalm 91': '1 He who dwells in the shelter of the Most High will abide in the shadow of the Almighty. 2 I will say to the Lord, “My refuge and my fortress, my God, in whom I trust.” 3 For he will deliver you from the snare of the fowler and from the deadly pestilence. 4 He will cover you with his pinions, and under his wings you will find refuge; his faithfulness is a shield and buckler. 5 You will not fear the terror of the night, nor the arrow that flies by day, 6 nor the pestilence that stalks in darkness, nor the destruction that wastes at noonday. 7 A thousand may fall at your side, ten thousand at your right hand, but it will not come near you. 8 You will only look with your eyes and see the recompense of the wicked. 9 Because you have made the Lord your dwelling place— the Most High, who is my refuge— 10 no evil shall be allowed to befall you, no plague come near your tent. 11 For he will command his angels concerning you to guard you in all your ways. 12 On their hands they will bear you up, lest you strike your foot against a stone. 13 You will tread on the lion and the adder; the young lion and the serpent you will trample underfoot. 14 “Because he holds fast to me in love, I will deliver him; I will protect him, because he knows my name. 15 When he calls to me, I will answer him; I will be with him in trouble; I will rescue him and honor him. 16 With long life I will satisfy him and show him my salvation.”',
    'isaiah 54:14-17': '14 In righteousness you shall be established; you shall be far from oppression, for you shall not fear; and from terror, for it shall not come near you. 15 If anyone stirs up strife, it is not from me; whoever stirs up strife with you shall fall because of you. 16 Behold, I have created the smith who blows the fire of coals and produces a weapon for its purpose. I have also created the ravager to destroy; 17 no weapon that is fashioned against you shall succeed, and you shall refute every tongue that rises against you in judgment. This is the heritage of the servants of the Lord and their vindication from me, declares the Lord.”',
    'luke 10:19': '19 Behold, I have given you authority to tread on serpents and scorpions, and over all the power of the enemy, and nothing shall hurt you.',
    'numbers 23:23': '23 For there is no enchantment against Jacob, no divination against Israel; now it shall be said of Jacob and Israel, ‘What has God wrought!’',
    'proverbs 26:2': '2 Like a sparrow in its flitting, like a swallow in its flying, a curse that is causeless does not alight.',
    'mark 16:15-18': '15 And he said to them, “Go into all the world and proclaim the gospel to the whole creation. 16 Whoever believes and is baptized will be saved, but whoever does not believe will be condemned. 17 And these signs will accompany those who believe: in my name they will cast out demons; they will speak in new tongues; 18 they will pick up serpents with their hands; and if they drink any deadly poison, it will not hurt them; they will lay their hands on the sick, and they will recover.”',
    'mark 11:23-24': '23 Truly, I say to you, whoever says to this mountain, ‘Be taken up and thrown into the sea,’ and does not doubt in his heart, but believes that what he says will come to pass, it will be done for him. 24 Therefore I tell you, whatever you ask in prayer, believe that you have received it, and it will be yours.',
    'matt 28:18': '18 And Jesus came and said to them, “All authority in heaven and on earth has been given to me.”',
    'romans 13:1-2': '1 Let every person be subject to the governing authorities. For there is no authority except from God, and those that exist have been instituted by God. 2 Therefore whoever resists the authorities resists what God has appointed, and those who resist will incur judgment.',
    'romans 10:17': '17 So faith comes from hearing, and hearing through the word of Christ.',
    'john 15:7': '7 If you abide in me, and my words abide in you, ask whatever you wish, and it will be done for you.',

    // Study 4
    'amos 3:3': '3 “Do two walk together, unless they have agreed to meet?”',
    'proverbs 13:20': '20 Whoever walks with the wise becomes wise, but the companion of fools will suffer harm.',
    'proverbs 24:1-2': '1 Be not envious of evil men, nor desire to be with them, 2 for their hearts devise violence, and their lips talk of trouble.',
    'colossians 4:16': '16 And when this letter has been read among you, have it also read in the church of the Laodiceans; and see that you also read the letter from Laodicea.',
    'proverbs 17:28': '28 Even a fool who keeps silent is considered wise; when he closes his lips, he is deemed intelligent.',
    'psalm 1:1-2': '1 Blessed is the man who walks not in the counsel of the wicked, nor stands in the way of sinners, nor sits in the seat of scoffers; 2 but his delight is in the law of the Lord, and on his law he meditates day and night.',

    // Study 5 (many verses – we'll add the key ones; some may already be in original)
    'genesis 17:1': '1 When Abram was ninety-nine years old the Lord appeared to Abram and said to him, “I am God Almighty; walk before me, and be blameless.”',
    'genesis 5:21-23': '21 When Enoch had lived 65 years, he fathered Methuselah. 22 Enoch walked with God after he fathered Methuselah 300 years and had other sons and daughters. 23 Thus all the days of Enoch were 365 years.',
    'genesis 6:9': '9 These are the generations of Noah. Noah was a righteous man, blameless in his generation. Noah walked with God.',
    'luke 2:46-52': '46 After three days they found him in the temple, sitting among the teachers, listening to them and asking them questions. 47 And all who heard him were amazed at his understanding and his answers. 48 And when his parents saw him, they were astonished. And his mother said to him, “Son, why have you treated us so? Behold, your father and I have been searching for you in great distress.” 49 And he said to them, “Why were you looking for me? Did you not know that I must be in my Father’s house?” 50 And they did not understand the saying that he spoke to them. 51 And he went down with them and came to Nazareth and was submissive to them. And his mother treasured up all these things in her heart. 52 And Jesus increased in wisdom and in stature and in favor with God and man.',
    'luke 2:25-37': '25 Now there was a man in Jerusalem, whose name was Simeon, and this man was righteous and devout, waiting for the consolation of Israel, and the Holy Spirit was upon him. 26 And it had been revealed to him by the Holy Spirit that he would not see death before he had seen the Lord’s Christ. 27 And he came in the Spirit into the temple, and when the parents brought in the child Jesus, to do for him according to the custom of the Law, 28 he took him up in his arms and blessed God and said, 29 “Lord, now you are letting your servant depart in peace, according to your word; 30 for my eyes have seen your salvation 31 that you have prepared in the presence of all peoples, 32 a light for revelation to the Gentiles, and for glory to your people Israel.” 33 And his father and his mother marveled at what was said about him. 34 And Simeon blessed them and said to Mary his mother, “Behold, this child is appointed for the fall and rising of many in Israel, and for a sign that is opposed 35 (and a sword will pierce through your own soul also), so that thoughts from many hearts may be revealed.” 36 And there was a prophetess, Anna, the daughter of Phanuel, of the tribe of Asher. She was advanced in years, having lived with her husband seven years from when she was a virgin, 37 and then as a widow until she was eighty-four. She did not depart from the temple, worshiping with fasting and prayer night and day.',
    'daniel 1:8': '8 But Daniel resolved that he would not defile himself with the king’s food, or with the wine that he drank. Therefore he asked the chief of the eunuchs to allow him not to defile himself.',
    'genesis 21:33': '33 Abraham planted a tamarisk tree in Beersheba and called there on the name of the Lord, the Everlasting God.',
    'jeremiah 10:10': '10 But the Lord is the true God; he is the living God and the everlasting King. At his wrath the earth quakes, and the nations cannot endure his indignation.',
    'deuteronomy 32:39-40': '39 “See now that I, even I, am he, and there is no god beside me; I kill and I make alive; I wound and I heal; and there is none that can deliver out of my hand. 40 For I lift up my hand to heaven and swear, As I live forever,”',
    'jeremiah 31:3': '3 the Lord appeared to him from far away. I have loved you with an everlasting love; therefore I have continued my faithfulness to you.',
    'hosea 14:4': '4 I will heal their apostasy; I will love them freely, for my anger has turned from them.',
    'matt 19:17': '17 And he said to him, “Why do you ask me about what is good? There is only one who is good. If you would enter life, keep the commandments.”',
    'psalm 52:1': '1 Why do you boast of evil, O mighty man? The steadfast love of God endures all the day.',
    'isaiah 54:8': '8 In overflowing anger for a moment I hid my face from you, but with everlasting love I will have compassion on you,” says the Lord, your Redeemer.',
    'luke 5:21': '21 And the scribes and the Pharisees began to question, saying, “Who is this who speaks blasphemies? Who can forgive sins but God alone?”',
    'psalm 37:26': '26 He is ever lending generously, and his children become a blessing.',
    'psalm 145:8': '8 The Lord is gracious and merciful, slow to anger and abounding in steadfast love.',
    'lamentations 3:22': '22 The steadfast love of the Lord never ceases; his mercies never come to an end;',
    'romans 9:15': '15 For he says to Moses, “I will have mercy on whom I have mercy, and I will have compassion on whom I have compassion.”',
    'psalm 86:5': '5 For you, O Lord, are good and forgiving, abounding in steadfast love to all who call upon you.',
    'daniel 9:9': '9 To the Lord our God belong mercy and forgiveness, for we have rebelled against him',
    'numbers 23:19': '19 God is not man, that he should lie, or a son of man, that he should change his mind. Has he said, and will he not do it? Or has he spoken, and will he not fulfill it?',
    'jeremiah 4:28': '28 For this the earth shall mourn, and the heavens above be dark; for I have spoken; I have not relented, nor will I turn back.”',
    'romans 15:5': '5 May the God of endurance and encouragement grant you to live in such harmony with one another, in accord with Christ Jesus,',
    'exodus 34:6': '6 The Lord passed before him and proclaimed, “The Lord, the Lord, a God merciful and gracious, slow to anger, and abounding in steadfast love and faithfulness,”',
    'isaiah 49:15': '15 “Can a woman forget her nursing child, that she should have no compassion on the son of her womb? Even these may forget, yet I will not forget you.”',
    'luke 1:49': '49 for he who is mighty has done great things for me, and holy is his name.',
    'acts 10:34': '34 So Peter opened his mouth and said: “Truly I understand that God shows no partiality,”',
    'matt 20:13': '13 But he replied to one of them, ‘Friend, I am doing you no wrong. Did you not agree with me for a denarius?’',
    'ezra 7:27': '27 Blessed be the Lord, the God of our fathers, who put such a thing as this into the heart of the king, to beautify the house of the Lord that is in Jerusalem,',
    'matt 3:6': '6 and they were baptized by him in the river Jordan, confessing their sins.',
    'hebrews 4:13': '13 And no creature is hidden from his sight, but all are naked and exposed to the eyes of him to whom we must give account.',
    'job 26:6': '6 Sheol is naked before God, and Abaddon has no covering.',
    'acts 17:27': '27 that they should seek God, and perhaps feel their way toward him and find him. Yet he is actually not far from each one of us,',
    'psalm 139:7-12': '7 Where shall I go from your Spirit? Or where shall I flee from your presence? 8 If I ascend to heaven, you are there! If I make my bed in Sheol, you are there! 9 If I take the wings of the morning and dwell in the uttermost parts of the sea, 10 even there your hand shall lead me, and your right hand shall hold me. 11 If I say, “Surely the darkness shall cover me, and the light about me be night,” 12 even the darkness is not dark to you; the night is bright as the day, for darkness is as light with you.',
    'proverbs 15:3': '3 The eyes of the Lord are in every place, keeping watch on the evil and the good.',
    'psalm 18:1': '1 I love you, O Lord, my strength.',
    'psalm 9:9': '9 The Lord is a stronghold for the oppressed, a stronghold in times of trouble.',
    'psalm 46:1': '1 God is our refuge and strength, a very present help in trouble.',
    'psalm 62:8': '8 Trust in him at all times, O people; pour out your heart before him; God is a refuge for us. Selah',
    'isaiah 66:2': '2 All these things my hand has made, and so all these things came to be, declares the Lord. But this is the one to whom I will look: he who is humble and contrite in spirit and trembles at my word.',
    'psalm 51:6': '6 Behold, you delight in truth in the inward being, and you teach me wisdom in the secret heart.',
    'psalm 51:17': '17 The sacrifices of God are a broken spirit; a broken and contrite heart, O God, you will not despise.',
    'proverbs 21:2': '2 Every way of a man is right in his own eyes, but the Lord weighs the heart.',
    'proverbs 16:2': '2 All the ways of a man are pure in his own eyes, but the Lord weighs the spirit.',
    'matt 23:13': '13 “But woe to you, scribes and Pharisees, hypocrites! For you shut the kingdom of heaven in people’s faces. For you neither enter yourselves nor allow those who would enter to go in.”',
    'job 13:16': '16 This will be my salvation, that the godly shall not come before him.',
    'proverbs 3:5': '5 Trust in the Lord with all your heart, and do not lean on your own understanding.',
    'job 36:11': '11 If they listen and serve him, they complete their days in prosperity, and their years in pleasantness.',
    'genesis 22:1-14': '1 After these things God tested Abraham and said to him, “Abraham!” And he said, “Here I am.” 2 He said, “Take your son, your only son Isaac, whom you love, and go to the land of Moriah, and offer him there as a burnt offering on one of the mountains of which I shall tell you.” 3 So Abraham rose early in the morning, saddled his donkey, and took two of his young men with him, and his son Isaac. And he cut the wood for the burnt offering and arose and went to the place of which God had told him. 4 On the third day Abraham lifted up his eyes and saw the place from afar. 5 Then Abraham said to his young men, “Stay here with the donkey; I and the boy will go over there and worship and come again to you.” 6 And Abraham took the wood of the burnt offering and laid it on Isaac his son. And he took in his hand the fire and the knife. So they went both of them together. 7 And Isaac said to his father Abraham, “My father!” And he said, “Here I am, my son.” He said, “Behold, the fire and the wood, but where is the lamb for a burnt offering?” 8 Abraham said, “God will provide for himself the lamb for a burnt offering, my son.” So they went both of them together. 9 When they came to the place of which God had told him, Abraham built the altar there and laid the wood in order and bound Isaac his son and laid him on the altar, on top of the wood. 10 Then Abraham reached out his hand and took the knife to slaughter his son. 11 But the angel of the Lord called to him from heaven and said, “Abraham, Abraham!” And he said, “Here I am.” 12 He said, “Do not lay your hand on the boy or do anything to him, for now I know that you fear God, seeing you have not withheld your son, your only son, from me.” 13 And Abraham lifted up his eyes and looked, and behold, behind him was a ram, caught in a thicket by his horns. And Abraham went and took the ram and offered it up as a burnt offering instead of his son. 14 So Abraham called the name of that place, “The Lord will provide”; as it is said to this day, “On the mount of the Lord it shall be provided.”',
    'isaiah 15:11': '11 (This reference is unclear; please consult your Bible.)', // Keeping as is
    '2 corinthians 6:6-14': '6 by purity, knowledge, patience, kindness, the Holy Spirit, genuine love; 7 by truthful speech, and the power of God; with the weapons of righteousness for the right hand and for the left; 8 through honor and dishonor, through slander and praise. We are treated as impostors, and yet are true; 9 as unknown, and yet well known; as dying, and behold, we live; as punished, and yet not killed; 10 as sorrowful, yet always rejoicing; as poor, yet making many rich; as having nothing, yet possessing everything. 11 We have spoken freely to you, Corinthians; our heart is wide open. 12 You are not restricted by us, but you are restricted in your own affections. 13 In return (I speak as to children) widen your hearts also. 14 Do not be unequally yoked with unbelievers. For what partnership has righteousness with lawlessness? Or what fellowship has light with darkness?',
    'psalm 66:18': '18 If I had cherished iniquity in my heart, the Lord would not have listened.',
    'matt 6:9': '9 Pray then like this: “Our Father in heaven, hallowed be your name.”',
    'john 17:23': '23 I in them and you in me, that they may become perfectly one, so that the world may know that you sent me and loved them even as you loved me.',
    'psalm 103:2': '2 Bless the Lord, O my soul, and forget not all his benefits,',
    'genesis 28:11-19': '11 And he came to a certain place and stayed there that night, because the sun had set. Taking one of the stones of the place, he put it under his head and lay down in that place to sleep. 12 And he dreamed, and behold, there was a ladder set up on the earth, and the top of it reached to heaven. And behold, the angels of God were ascending and descending on it! 13 And behold, the Lord stood above it and said, “I am the Lord, the God of Abraham your father and the God of Isaac. The land on which you lie I will give to you and to your offspring. 14 Your offspring shall be like the dust of the earth, and you shall spread abroad to the west and to the east and to the north and to the south, and in you and your offspring shall all the families of the earth be blessed. 15 Behold, I am with you and will keep you wherever you go, and will bring you back to this land. For I will not leave you until I have done what I have promised you.” 16 Then Jacob awoke from his sleep and said, “Surely the Lord is in this place, and I did not know it.” 17 And he was afraid and said, “How awesome is this place! This is none other than the house of God, and this is the gate of heaven.” 18 So early in the morning Jacob took the stone that he had put under his head and set it up for a pillar and poured oil on the top of it. 19 He called the name of that place Bethel, but the name of the city was Luz at the first.',
    'genesis 35:9-15': '9 God appeared to Jacob again, when he came from Paddan-aram, and blessed him. 10 And God said to him, “Your name is Jacob; no longer shall your name be called Jacob, but Israel shall be your name.” So he called his name Israel. 11 And God said to him, “I am God Almighty: be fruitful and multiply. A nation and a company of nations shall come from you, and kings shall come from your own body. 12 The land that I gave to Abraham and Isaac I will give to you, and I will give the land to your offspring after you.” 13 Then God went up from him in the place where he had spoken with him. 14 And Jacob set up a pillar in the place where he had spoken with him, a pillar of stone. He poured out a drink offering on it and poured oil on it. 15 So Jacob called the name of the place where God had spoken with him Bethel.',
    'psalm 103:7': '7 He made known his ways to Moses, his acts to the people of Israel.',
    'isaiah 28:9': '9 “Whom will he teach knowledge, and whom will he make to understand the message? Those who are weaned from the milk, those taken from the breast?”',
    'john 15:4': '4 Abide in me, and I in you. As the branch cannot bear fruit by itself, unless it abides in the vine, neither can you, unless you abide in me.',
    'john 17:24': '24 Father, I desire that they also, whom you have given me, may be with me where I am, to see my glory that you have given me because you loved me before the foundation of the world.',
    'genesis 22:5': '5 Then Abraham said to his young men, “Stay here with the donkey; I and the boy will go over there and worship and come again to you.”',
    'john 4:23-24': '23 But the hour is coming, and is now here, when the true worshipers will worship the Father in spirit and truth, for the Father is seeking such people to worship him. 24 God is spirit, and those who worship him must worship in spirit and truth.”',
    'matt 6:16': '16 “And when you fast, do not look gloomy like the hypocrites, for they disfigure their faces that their fasting may be seen by others. Truly, I say to you, they have received their reward.”',
    'matt 5:42': '42 Give to the one who begs from you, and do not refuse the one who would borrow from you.',
    'matt 28:19': '19 Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,',
    'mark 16:15': '15 And he said to them, “Go into all the world and proclaim the gospel to the whole creation.”',
    'exodus 23:25': '25 You shall serve the Lord your God, and he will bless your bread and your water, and I will take sickness away from among you.',
    'psalm 150': '1 Praise the Lord! Praise God in his sanctuary; praise him in his mighty heavens! 2 Praise him for his mighty deeds; praise him according to his excellent greatness! 3 Praise him with trumpet sound; praise him with lute and harp! 4 Praise him with tambourine and dance; praise him with strings and pipe! 5 Praise him with sounding cymbals; praise him with loud clashing cymbals! 6 Let everything that has breath praise the Lord! Praise the Lord!',
    'psalm 105:1': '1 Oh give thanks to the Lord; call upon his name; make known his deeds among the peoples!',
    'genesis 18:33': '33 And the Lord went his way, when he had finished speaking to Abraham, and Abraham returned to his place.',
    'exodus 33:9-11': '9 When Moses entered the tent, the pillar of cloud would descend and stand at the entrance of the tent, and the Lord would speak with Moses. 10 And when all the people saw the pillar of cloud standing at the entrance of the tent, all the people would rise up and worship, each at his tent door. 11 Thus the Lord used to speak to Moses face to face, as a man speaks to his friend. When Moses turned again into the camp, his assistant Joshua the son of Nun, a young man, would not depart from the tent.',
    'isaiah 1:18': '18 “Come now, let us reason together, says the Lord: though your sins are like scarlet, they shall be as white as snow; though they are red like crimson, they shall become like wool.”',
    'matt 6:9-13': '9 Pray then like this: “Our Father in heaven, hallowed be your name. 10 Your kingdom come, your will be done, on earth as it is in heaven. 11 Give us this day our daily bread, 12 and forgive us our debts, as we also have forgiven our debtors. 13 And lead us not into temptation, but deliver us from evil.”',
    'psalm 119:105': '105 Your word is a lamp to my feet and a light to my path.',
    'psalm 109:128': '128 I hold your precepts dear; therefore I hate every false way.',
    'mark 1:35': '35 And rising very early in the morning, while it was still dark, he departed and went out to a desolate place, and there he prayed.',
    'psalm 5:3': '3 O Lord, in the morning you hear my voice; in the morning I prepare a sacrifice for you and watch.',
    'isaiah 50:4': '4 The Lord God has given me the tongue of those who are taught, that I may know how to sustain with a word him who is weary. Morning by morning he awakens; he awakens my ear to hear as those who are taught.',

    // Study 6
    'proverbs 27:17': '17 Iron sharpens iron, and one man sharpens another.',
    'acts 15:32': '32 And Judas and Silas, who were themselves prophets, encouraged and strengthened the brothers with many words.',
    'malachi 3:16-17': '16 Then those who feared the Lord spoke with one another. The Lord paid attention and heard them, and a book of remembrance was written before him of those who feared the Lord and esteemed his name. 17 “They shall be mine, says the Lord of hosts, in the day when I make up my treasured possession, and I will spare them as a man spares his son who serves him.”',
    'psalm 133': '1 Behold, how good and pleasant it is when brothers dwell in unity! 2 It is like the precious oil on the head, running down on the beard, on the beard of Aaron, running down on the collar of his robes! 3 It is like the dew of Hermon, which falls on the mountains of Zion! For there the Lord has commanded the blessing, life forevermore.',
    'hebrews 3:13': '13 But exhort one another every day, as long as it is called “today,” that none of you may be hardened by the deceitfulness of sin.',
    'acts 13:15': '15 After the reading from the Law and the Prophets, the rulers of the synagogue sent a message to them, saying, “Brothers, if you have any word of encouragement for the people, say it.”',
    '1 corinthians 14:26': '26 What then, brothers? When you come together, each one has a hymn, a lesson, a revelation, a tongue, or an interpretation. Let all things be done for building up.',
    'acts 2:42-47': '42 And they devoted themselves to the apostles’ teaching and the fellowship, to the breaking of bread and the prayers. 43 And awe came upon every soul, and many wonders and signs were being done through the apostles. 44 And all who believed were together and had all things in common. 45 And they were selling their possessions and belongings and distributing the proceeds to all, as any had need. 46 And day by day, attending the temple together and breaking bread in their homes, they received their food with glad and generous hearts, 47 praising God and having favor with all the people. And the Lord added to their number day by day those who were being saved.',
    'acts 2:47': '47 praising God and having favor with all the people. And the Lord added to their number day by day those who were being saved.',
    'psalm 133:1-3': '1 Behold, how good and pleasant it is when brothers dwell in unity! 2 It is like the precious oil on the head, running down on the beard, on the beard of Aaron, running down on the collar of his robes! 3 It is like the dew of Hermon, which falls on the mountains of Zion! For there the Lord has commanded the blessing, life forevermore.',

    // Study 7 (many already in original; we'll add a few key ones not present)
    'joel 2:28': '28 “And it shall come to pass afterward, that I will pour out my Spirit on all flesh; your sons and your daughters shall prophesy, your old men shall dream dreams, and your young men shall see visions.”',
    'john 14:15-17': '15 “If you love me, you will keep my commandments. 16 And I will ask the Father, and he will give you another Helper, to be with you forever, 17 even the Spirit of truth, whom the world cannot receive, because it neither sees him nor knows him. You know him, for he dwells with you and will be in you.”',
    'john 14:26': '26 But the Helper, the Holy Spirit, whom the Father will send in my name, he will teach you all things and bring to your remembrance all that I have said to you.',
    'john 16:7-15': '7 Nevertheless, I tell you the truth: it is to your advantage that I go away, for if I do not go away, the Helper will not come to you. But if I go, I will send him to you. 8 And when he comes, he will convict the world concerning sin and righteousness and judgment: 9 concerning sin, because they do not believe in me; 10 concerning righteousness, because I go to the Father, and you will see me no longer; 11 concerning judgment, because the ruler of this world is judged. 12 “I still have many things to say to you, but you cannot bear them now. 13 When the Spirit of truth comes, he will guide you into all the truth, for he will not speak on his own authority, but whatever he hears he will speak, and he will declare to you the things that are to come. 14 He will glorify me, for he will take what is mine and declare it to you. 15 All that the Father has is mine; therefore I said that he will take what is mine and declare it to you.”',
    'acts 1:8': '8 But you will receive power when the Holy Spirit has come upon you, and you will be my witnesses in Jerusalem and in all Judea and Samaria, and to the end of the earth.”',
    'acts 5:3-4': '3 But Peter said, “Ananias, why has Satan filled your heart to lie to the Holy Spirit and to keep back for yourself part of the proceeds of the land? 4 While it remained unsold, did it not remain your own? And after it was sold, was it not at your disposal? Why is it that you have contrived this deed in your heart? You have not lied to man but to God.”',
    'john 16:15': '15 All that the Father has is mine; therefore I said that he will take what is mine and declare it to you.',
    'luke 1:35': '35 And the angel answered her, “The Holy Spirit will come upon you, and the power of the Most High will overshadow you; therefore the child to be born will be called holy—the Son of God.”',
    'luke 24:49': '49 And behold, I am sending the promise of my Father upon you. But stay in the city until you are clothed with power from on high.”',
    'isaiah 11:2': '2 And the Spirit of the Lord shall rest upon him, the Spirit of wisdom and understanding, the Spirit of counsel and might, the Spirit of knowledge and the fear of the Lord.',
    'acts 1:14': '14 All these with one accord were devoting themselves to prayer, together with the women and Mary the mother of Jesus, and his brothers.',
    'john 14:17': '17 even the Spirit of truth, whom the world cannot receive, because it neither sees him nor knows him. You know him, for he dwells with you and will be in you.',
    'john 16:13': '13 When the Spirit of truth comes, he will guide you into all the truth, for he will not speak on his own authority, but whatever he hears he will speak, and he will declare to you the things that are to come.',
    'acts 13:2': '2 While they were worshiping the Lord and fasting, the Holy Spirit said, “Set apart for me Barnabas and Saul for the work to which I have called them.”',
    '2 samuel 23:2': '2 “The Spirit of the Lord speaks by me; his word is on my tongue.”',
    'romans 15:30': '30 I appeal to you, brothers, by our Lord Jesus Christ and by the love of the Spirit, to strive together with me in your prayers to God on my behalf,',
    'matt 3:16': '16 And when Jesus was baptized, immediately he went up from the water, and behold, the heavens were opened to him, and he saw the Spirit of God descending like a dove and coming to rest on him;',
    'genesis 6:3': '3 Then the Lord said, “My Spirit shall not abide in man forever, for he is flesh: his days shall be 120 years.”',
    'john 15:26': '26 “But when the Helper comes, whom I will send to you from the Father, the Spirit of truth, who proceeds from the Father, he will bear witness about me.”',
    'ezekiel 36:26': '26 And I will give you a new heart, and a new spirit I will put within you. And I will remove the heart of stone from your flesh and give you a heart of flesh.',
    '2 corinthians 1:22': '22 and who has also put his seal on us and given us his Spirit in our hearts as a guarantee.',
    'isaiah 30:15': '15 For thus said the Lord God, the Holy One of Israel, “In returning and rest you shall be saved; in quietness and in trust shall be your strength.” But you were unwilling,',
    'isaiah 63:14': '14 Like livestock that go down into the valley, the Spirit of the Lord gave them rest. So you led your people, to make for yourself a glorious name.',
    'ezekiel 36:27': '27 And I will put my Spirit within you, and cause you to walk in my statutes and be careful to obey my rules.',
    'acts 5:32': '32 And we are witnesses to these things, and so is the Holy Spirit, whom God has given to those who obey him.”',
    'isaiah 61:1': '1 The Spirit of the Lord God is upon me, because the Lord has anointed me to bring good news to the poor; he has sent me to bind up the brokenhearted, to proclaim liberty to the captives, and the opening of the prison to those who are bound;',
    'acts 4:31': '31 And when they had prayed, the place in which they were gathered together was shaken, and they were all filled with the Holy Spirit and continued to speak the word of God with boldness.',
    'acts 20:28': '28 Pay careful attention to yourselves and to all the flock, in which the Holy Spirit has made you overseers, to care for the church of God, which he obtained with his own blood.',
    'john 16:8-9': '8 And when he comes, he will convict the world concerning sin and righteousness and judgment: 9 concerning sin, because they do not believe in me;',
    'acts 2:37': '37 Now when they heard this they were cut to the heart, and said to Peter and the rest of the apostles, “Brothers, what shall we do?”',
    'john 16:10': '10 concerning righteousness, because I go to the Father, and you will see me no longer;',
    'john 16:11': '11 concerning judgment, because the ruler of this world is judged.',
    'psalm 32:8': '8 I will instruct you and teach you in the way you should go; I will counsel you with my eye upon you.',
    'matt 10:20': '20 For it is not you who speak, but the Spirit of your Father speaking through you.',
    'isaiah 26:3': '3 You keep him in perfect peace whose mind is stayed on you, because he trusts in you.',
    'acts 2:4': '4 And they were all filled with the Holy Spirit and began to speak in other tongues as the Spirit gave them utterance.',
    'isaiah 28:11-12': '11 For by people of strange lips and with a foreign tongue the Lord will speak to this people, 12 to whom he has said, “This is rest; give rest to the weary; and this is repose”; yet they would not hear.',
    'mark 16:17': '17 And these signs will accompany those who believe: in my name they will cast out demons; they will speak in new tongues;',
    'mark 13:5-37': '5 And Jesus began to say to them, “See that no one leads you astray. 6 Many will come in my name, saying, ‘I am he!’ and they will lead many astray. 7 And when you hear of wars and rumors of wars, do not be alarmed. This must take place, but the end is not yet. 8 For nation will rise against nation, and kingdom against kingdom. There will be earthquakes in various places; there will be famines. These are but the beginning of the birth pains. 9 “But be on your guard. For they will deliver you over to councils, and you will be beaten in synagogues, and you will stand before governors and kings for my sake, to bear witness before them. 10 And the gospel must first be proclaimed to all nations. 11 And when they bring you to trial and deliver you over, do not be anxious beforehand what you are to say, but say whatever is given you in that hour, for it is not you who speak, but the Holy Spirit. 12 And brother will deliver brother over to death, and the father his child, and children will rise against parents and have them put to death. 13 And you will be hated by all for my name’s sake. But the one who endures to the end will be saved. 14 “But when you see the abomination of desolation standing where he ought not to be (let the reader understand), then let those who are in Judea flee to the mountains. 15 Let the one who is on the housetop not go down, nor enter his house, to take anything out, 16 and let the one who is in the field not turn back to take his cloak. 17 And alas for women who are pregnant and for those who are nursing infants in those days! 18 Pray that it may not happen in winter. 19 For in those days there will be such tribulation as has not been from the beginning of the creation that God created until now, and never will be. 20 And if the Lord had not cut short the days, no human being would be saved. But for the sake of the elect, whom he chose, he shortened the days. 21 And then if anyone says to you, ‘Look, here is the Christ!’ or ‘Look, there he is!’ do not believe it. 22 For false christs and false prophets will arise and perform signs and wonders, to lead astray, if possible, the elect. 23 But be on guard; I have told you all things beforehand. 24 “But in those days, after that tribulation, the sun will be darkened, and the moon will not give its light, 25 and the stars will be falling from heaven, and the powers in the heavens will be shaken. 26 And then they will see the Son of Man coming in clouds with great power and glory. 27 And then he will send out the angels and gather his elect from the four winds, from the ends of the earth to the ends of heaven. 28 “From the fig tree learn its lesson: as soon as its branch becomes tender and puts out its leaves, you know that summer is near. 29 So also, when you see these things taking place, you know that he is near, at the very gates. 30 Truly, I say to you, this generation will not pass away until all these things take place. 31 Heaven and earth will pass away, but my words will not pass away. 32 “But concerning that day or that hour, no one knows, not even the angels in heaven, nor the Son, but only the Father. 33 Be on guard, keep awake. For you do not know when the time will come. 34 It is like a man going on a journey, when he leaves home and puts his servants in charge, each with his work, and commands the doorkeeper to stay awake. 35 Therefore stay awake—for you do not know when the master of the house will come, in the evening, or at midnight, or when the rooster crows, or in the morning— 36 lest he come suddenly and find you asleep. 37 And what I say to you I say to all: Stay awake.”',
    'acts 11:27-28': '27 Now in these days prophets came down from Jerusalem to Antioch. 28 And one of them named Agabus stood up and foretold by the Spirit that there would be a great famine over all the world (this took place in the days of Claudius).',
    'acts 15:35': '35 But Paul and Barnabas remained in Antioch, teaching and preaching the word of the Lord, with many others also.',
    'acts 21:10-11': '10 While we were staying for many days, a prophet named Agabus came down from Judea. 11 And coming to us, he took Paul’s belt and bound his own feet and hands and said, “Thus says the Holy Spirit, ‘This is how the Jews at Jerusalem will bind the man who owns this belt and deliver him into the hands of the Gentiles.’”',
    'acts 16:16-18': '16 As we were going to the place of prayer, we were met by a slave girl who had a spirit of divination and brought her owners much gain by fortune-telling. 17 She followed Paul and us, crying out, “These men are servants of the Most High God, who proclaim to you the way of salvation.” 18 And this she kept doing for many days. Paul, having become greatly annoyed, turned and said to the spirit, “I command you in the name of Jesus Christ to come out of her.” And it came out that very hour.',
    'luke 9:51-56': '51 When the days drew near for him to be taken up, he set his face to go to Jerusalem. 52 And he sent messengers ahead of him, who went and entered a village of the Samaritans, to make preparations for him. 53 But the people did not receive him, because his face was set toward Jerusalem. 54 And when his disciples James and John saw it, they said, “Lord, do you want us to tell fire to come down from heaven and consume them?” 55 But he turned and rebuked them. 56 And they went on to another village.',
    'isaiah 1:16-17': '16 Wash yourselves; make yourselves clean; remove the evil of your deeds from before my eyes; cease to do evil, 17 learn to do good; seek justice, correct oppression; bring justice to the fatherless, plead the widow’s cause.',
    'genesis 6:13-22': '13 And God said to Noah, “I have determined to make an end of all flesh, for the earth is filled with violence through them. Behold, I will destroy them with the earth. 14 Make yourself an ark of gopher wood. Make rooms in the ark, and cover it inside and out with pitch. 15 This is how you are to make it: the length of the ark 300 cubits, its breadth 50 cubits, and its height 30 cubits. 16 Make a roof for the ark, and finish it to a cubit above, and set the door of the ark in its side. Make it with lower, second, and third decks. 17 For behold, I will bring a flood of waters upon the earth to destroy all flesh in which is the breath of life under heaven. Everything that is on the earth shall die. 18 But I will establish my covenant with you, and you shall come into the ark, you, your sons, your wife, and your sons’ wives with you. 19 And of every living thing of all flesh, you shall bring two of every sort into the ark to keep them alive with you. They shall be male and female. 20 Of the birds according to their kinds, and of the animals according to their kinds, of every creeping thing of the ground, according to its kind, two of every sort shall come in to you to keep them alive. 21 Also take with you every sort of food that is eaten, and store it up. It shall serve as food for you and for them.” 22 Noah did this; he did all that God commanded him.',
    'acts 9:10-16': '10 Now there was a disciple at Damascus named Ananias. The Lord said to him in a vision, “Ananias.” And he said, “Here I am, Lord.” 11 And the Lord said to him, “Rise and go to the street called Straight, and at the house of Judas look for a man of Tarsus named Saul, for behold, he is praying, 12 and he has seen in a vision a man named Ananias come in and lay his hands on him so that he might regain his sight.” 13 But Ananias answered, “Lord, I have heard from many about this man, how much evil he has done to your saints at Jerusalem. 14 And here he has authority from the chief priests to bind all who call on your name.” 15 But the Lord said to him, “Go, for he is a chosen instrument of mine to carry my name before the Gentiles and kings and the children of Israel. 16 For I will show him how much he must suffer for the sake of my name.”',
    'acts 3:6-8': '6 But Peter said, “I have no silver and gold, but what I do have I give to you. In the name of Jesus Christ of Nazareth, rise up and walk!” 7 And he took him by the right hand and raised him up, and immediately his feet and ankles were made strong. 8 And leaping up, he stood and began to walk, and entered the temple with them, walking and leaping and praising God.',
    'matt 9:20-26': '20 And behold, a woman who had suffered from a discharge of blood for twelve years came up behind him and touched the fringe of his garment, 21 for she said to herself, “If I only touch his garment, I will be made well.” 22 Jesus turned, and seeing her he said, “Take heart, daughter; your faith has made you well.” And instantly the woman was made well. 23 And when Jesus came to the ruler’s house and saw the flute players and the crowd making a commotion, 24 he said, “Go away, for the girl is not dead but sleeping.” And they laughed at him. 25 But when the crowd had been put outside, he went in and took her by the hand, and the girl arose. 26 And the report of this went through all that district.',
    'matt 14:28-30': '28 And Peter answered him, “Lord, if it is you, command me to come to you on the water.” 29 He said, “Come.” So Peter got out of the boat and walked on the water and came to Jesus. 30 But when he saw the wind, he was afraid, and beginning to sink he cried out, “Lord, save me.”',
    'luke 1:37': '37 For nothing will be impossible with God.”',
    'matt 15:29-31': '29 Jesus went on from there and walked beside the Sea of Galilee. And he went up on the mountain and sat down there. 30 And great crowds came to him, bringing with them the lame, the blind, the crippled, the mute, and many others, and they put them at his feet, and he healed them, 31 so that the crowd wondered, when they saw the mute speaking, the crippled healthy, the lame walking, and the blind seeing. And they glorified the God of Israel.',
    'exodus 17:5-7': '5 And the Lord said to Moses, “Pass on before the people, taking with you some of the elders of Israel, and take in your hand the staff with which you struck the Nile, and go. 6 Behold, I will stand before you there on the rock at Horeb, and you shall strike the rock, and water shall come out of it, and the people will drink.” And Moses did so, in the sight of the elders of Israel. 7 And he called the name of the place Massah and Meribah, because of the quarreling of the people of Israel, and because they tested the Lord by saying, “Is the Lord among us or not?”',
    'joshua 10:12-14': '12 At that time Joshua spoke to the Lord in the day when the Lord gave the Amorites over to the sons of Israel, and he said in the sight of Israel, “Sun, stand still at Gibeon, and moon, in the Valley of Aijalon.” 13 And the sun stood still, and the moon stopped, until the nation took vengeance on their enemies. Is this not written in the Book of Jashar? The sun stopped in the midst of heaven and did not hurry to set for about a whole day. 14 There has been no day like it before or since, when the Lord heeded the voice of a man, for the Lord fought for Israel.',
    'acts 9:36-41': '36 Now there was in Joppa a disciple named Tabitha, which, translated, means Dorcas. She was full of good works and acts of charity. 37 In those days she became ill and died, and when they had washed her, they laid her in an upper room. 38 Since Lydda was near Joppa, the disciples, hearing that Peter was there, sent two men to him, urging him, “Please come to us without delay.” 39 So Peter rose and went with them. And when he arrived, they took him to the upper room. All the widows stood beside him weeping and showing tunics and other garments that Dorcas made while she was with them. 40 But Peter put them all outside, and knelt down and prayed; and turning to the body he said, “Tabitha, arise.” And she opened her eyes, and when she saw Peter she sat up. 41 And he gave her his hand and raised her up. Then, calling the saints and widows, he presented her alive.',
    'acts 9:11-12': '11 And the Lord said to him, “Rise and go to the street called Straight, and at the house of Judas look for a man of Tarsus named Saul, for behold, he is praying, 12 and he has seen in a vision a man named Ananias come in and lay his hands on him so that he might regain his sight.”',
    'acts 9:17-18': '17 So Ananias departed and entered the house. And laying his hands on him he said, “Brother Saul, the Lord Jesus who appeared to you on the road by which you came has sent me so that you may regain your sight and be filled with the Holy Spirit.” 18 And immediately something like scales fell from his eyes, and he regained his sight. Then he rose and was baptized;',
    'matt 16:18': '18 And I tell you, you are Peter, and on this rock I will build my church, and the gates of hell shall not prevail against it.',
    'acts 2:43': '43 And awe came upon every soul, and many wonders and signs were being done through the apostles.',
    'matt 28:16-20': '16 Now the eleven disciples went to Galilee, to the mountain to which Jesus had directed them. 17 And when they saw him they worshiped him, but some doubted. 18 And Jesus came and said to them, “All authority in heaven and on earth has been given to me. 19 Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, 20 teaching them to observe all that I have commanded you. And behold, I am with you always, to the end of the age.”',
    'amos 3:7': '7 “For the Lord God does nothing without revealing his secret to his servants the prophets.”',
    'numbers 12:5-8': '5 And the Lord came down in a pillar of cloud and stood at the entrance of the tent and called Aaron and Miriam, and they both came forward. 6 And he said, “Hear my words: If there is a prophet among you, I the Lord make myself known to him in a vision; I speak with him in a dream. 7 Not so with my servant Moses. He is faithful in all my house. 8 With him I speak mouth to mouth, clearly, and not in riddles, and he beholds the form of the Lord. Why then were you not afraid to speak against my servant Moses?”',
    'hosea 12:13': '13 By a prophet the Lord brought Israel up from Egypt, and by a prophet he was guarded.',
    'john 3:2': '2 This man came to Jesus by night and said to him, “Rabbi, we know that you are a teacher come from God, for no one can do these signs that you do unless God is with him.”',
    'matt 22:16': '16 And they sent their disciples to him, along with the Herodians, saying, “Teacher, we know that you are true and teach the way of God truthfully, and you do not care about anyone’s opinion, for you are not swayed by appearances.”',
    'isaiah 30:20-21': '20 And though the Lord give you the bread of adversity and the water of affliction, yet your Teacher will not hide himself anymore, but your eyes shall see your Teacher. 21 And your ears shall hear a word behind you, saying, “This is the way, walk in it,” when you turn to the right or when you turn to the left.',
    'acts 18:25-26': '25 He had been instructed in the way of the Lord. And being fervent in spirit, he spoke and taught accurately the things concerning Jesus, though he knew only the baptism of John. 26 He began to speak boldly in the synagogue, but when Priscilla and Aquila heard him, they took him aside and explained to him the way of God more accurately.',
    'acts 8:5-8': '5 Philip went down to the city of Samaria and proclaimed to them the Christ. 6 And the crowds with one accord paid attention to what was being said by Philip, when they heard him and saw the signs that he did. 7 For unclean spirits, crying out with a loud voice, came out of many who had them, and many who were paralyzed or lame were healed. 8 So there was much joy in that city.',
    'acts 21:8': '8 On the next day we departed and came to Caesarea, and we entered the house of Philip the evangelist, who was one of the seven, and stayed with him.',
    'matt 9:35-38': '35 And Jesus went throughout all the cities and villages, teaching in their synagogues and proclaiming the gospel of the kingdom and healing every disease and every affliction. 36 When he saw the crowds, he had compassion for them, because they were harassed and helpless, like sheep without a shepherd. 37 Then he said to his disciples, “The harvest is plentiful, but the laborers are few; 38 therefore pray earnestly to the Lord of the harvest to send out laborers into his harvest.”',
    'psalm 23:1-5': '1 The Lord is my shepherd; I shall not want. 2 He makes me lie down in green pastures. He leads me beside still waters. 3 He restores my soul. He leads me in paths of righteousness for his name’s sake. 4 Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff, they comfort me. 5 You prepare a table before me in the presence of my enemies; you anoint my head with oil; my cup overflows.',
    'jeremiah 3:15': '15 “And I will give you shepherds after my own heart, who will feed you with knowledge and understanding.”',
    'romans 12:7-8': '7 if service, in our serving; the one who teaches, in his teaching; 8 the one who exhorts, in his exhortation; the one who contributes, in generosity; the one who leads, with zeal; the one who does acts of mercy, with cheerfulness.',
    'hebrews 10:23-24': '23 Let us hold fast the confession of our hope without wavering, for he who promised is faithful. 24 And let us consider how to stir up one another to love and good works,',
    'luke 8:1-3': '1 Soon afterward he went on through cities and villages, proclaiming and bringing the good news of the kingdom of God. And the twelve were with him, 2 and also some women who had been healed of evil spirits and infirmities: Mary, called Magdalene, from whom seven demons had gone out, 3 and Joanna, the wife of Chuza, Herod’s household manager, and Susanna, and many others, who provided for them out of their means.',
    'acts 18:27': '27 And when he wished to cross to Achaia, the brothers encouraged him and wrote to the disciples to welcome him. When he arrived, he greatly helped those who through grace had believed,',
    'romans 16:3': '3 Greet Prisca and Aquila, my fellow workers in Christ Jesus,',
    'john 3:3-6': '3 Jesus answered him, “Truly, truly, I say to you, unless one is born again he cannot see the kingdom of God.” 4 Nicodemus said to him, “How can a man be born when he is old? Can he enter a second time into his mother’s womb and be born?” 5 Jesus answered, “Truly, truly, I say to you, unless one is born of water and the Spirit, he cannot enter the kingdom of God. 6 That which is born of the flesh is flesh, and that which is born of the Spirit is spirit.”',
    'matt 3:11': '11 “I baptize you with water for repentance, but he who is coming after me is mightier than I, whose sandals I am not worthy to carry. He will baptize you with the Holy Spirit and fire.”',
    'john 7:37-39': '37 On the last day of the feast, the great day, Jesus stood up and cried out, “If anyone thirsts, let him come to me and drink. 38 Whoever believes in me, as the Scripture has said, ‘Out of his heart will flow rivers of living water.’” 39 Now this he said about the Spirit, whom those who believed in him were to receive, for as yet the Spirit had not been given, because Jesus was not yet glorified.',
    'acts 2:1-4': '1 When the day of Pentecost arrived, they were all together in one place. 2 And suddenly there came from heaven a sound like a mighty rushing wind, and it filled the entire house where they were sitting. 3 And divided tongues as of fire appeared to them and rested on each one of them. 4 And they were all filled with the Holy Spirit and began to speak in other tongues as the Spirit gave them utterance.',
    'john 3:14': '14 And as Moses lifted up the serpent in the wilderness, so must the Son of Man be lifted up,',
    'luke 11:9-13': '9 And I tell you, ask, and it will be given to you; seek, and you will find; knock, and it will be opened to you. 10 For everyone who asks receives, and the one who seeks finds, and to the one who knocks it will be opened. 11 What father among you, if his son asks for a fish, will instead of a fish give him a serpent; 12 or if he asks for an egg, will give him a scorpion? 13 If you then, who are evil, know how to give good gifts to your children, how much more will the heavenly Father give the Holy Spirit to those who ask him!”',
    'acts 2:1': '1 When the day of Pentecost arrived, they were all together in one place.',
    'acts 2:16-17': '16 But this is what was uttered through the prophet Joel: 17 “‘And in the last days it shall be, God declares, that I will pour out my Spirit on all flesh, and your sons and your daughters shall prophesy, and your young men shall see visions, and your old men shall dream dreams;”',
    'acts 2:38-39': '38 And Peter said to them, “Repent and be baptized every one of you in the name of Jesus Christ for the forgiveness of your sins, and you will receive the gift of the Holy Spirit. 39 For the promise is for you and for your children and for all who are far off, everyone whom the Lord our God calls to himself.”',
    'acts 19:6': '6 And when Paul had laid his hands on them, the Holy Spirit came on them, and they began speaking in tongues and prophesying.',
    'acts 10:44-46': '44 While Peter was still saying these things, the Holy Spirit fell on all who heard the word. 45 And the believers from among the circumcised who had come with Peter were amazed, because the gift of the Holy Spirit was poured out even on the Gentiles. 46 For they were hearing them speaking in tongues and extolling God. Then Peter declared,',
    'acts 10:45-46': '45 And the believers from among the circumcised who had come with Peter were amazed, because the gift of the Holy Spirit was poured out even on the Gentiles. 46 For they were hearing them speaking in tongues and extolling God. Then Peter declared,',

    // Study 8
    'matt 28:20': '20 teaching them to observe all that I have commanded you. And behold, I am with you always, to the end of the age.”',
    'ezekiel 33:7': '7 “So you, son of man, I have made a watchman for the house of Israel. Whenever you hear a word from my mouth, you shall give them warning from me.”',
    'luke 19:10': '10 For the Son of Man came to seek and to save the lost.”',
    'matt 20:1-7': '1 “For the kingdom of heaven is like a master of a house who went out early in the morning to hire laborers for his vineyard. 2 After agreeing with the laborers for a denarius a day, he sent them into his vineyard. 3 And going out about the third hour he saw others standing idle in the marketplace, 4 and to them he said, ‘You go into the vineyard too, and whatever is right I will give you.’ 5 So they went. Going out again about the sixth hour and the ninth hour, he did the same. 6 And about the eleventh hour he went out and found others standing. And he said to them, ‘Why do you stand here idle all day?’ 7 They said to him, ‘Because no one has hired us.’ He said to them, ‘You go into the vineyard too.’”',
    'luke 14:16-24': '16 But he said to him, “A man once gave a great banquet and invited many. 17 And at the time for the banquet he sent his servant to say to those who had been invited, ‘Come, for everything is now ready.’ 18 But they all alike began to make excuses. The first said to him, ‘I have bought a field, and I must go out and see it. Please have me excused.’ 19 And another said, ‘I have bought five yoke of oxen, and I go to examine them. Please have me excused.’ 20 And another said, ‘I have married a wife, and therefore I cannot come.’ 21 So the servant came and reported these things to his master. Then the master of the house became angry and said to his servant, ‘Go out quickly to the streets and lanes of the city, and bring in the poor and crippled and blind and lame.’ 22 And the servant said, ‘Sir, what you commanded has been done, and still there is room.’ 23 And the master said to the servant, ‘Go out to the highways and hedges and compel people to come in, that my house may be filled. 24 For I tell you, none of those men who were invited shall taste my banquet.’”',
    'acts 8:4': '4 Now those who were scattered went about preaching the word.',
    'matt 9:35': '35 And Jesus went throughout all the cities and villages, teaching in their synagogues and proclaiming the gospel of the kingdom and healing every disease and every affliction.',
    'acts 16:31-34': '31 And they said, “Believe in the Lord Jesus, and you will be saved, you and your household.” 32 And they spoke the word of the Lord to him and to all who were in his house. 33 And he took them the same hour of the night and washed their wounds; and he was baptized at once, he and all his family. 34 Then he brought them up into his house and set food before them. And he rejoiced along with his entire household that he had believed in God.',
    'mark 5:16-20': '16 And those who had seen it described to them what had happened to the demon-possessed man and to the pigs. 17 And they began to beg Jesus to depart from their region. 18 As he was getting into the boat, the man who had been possessed with demons begged him that he might be with him. 19 And he did not permit him but said to him, “Go home to your friends and tell them how much the Lord has done for you, and how he has had mercy on you.” 20 And he went away and began to proclaim in the Decapolis how much Jesus had done for him, and everyone marveled.',
    'acts 8:5': '5 Philip went down to the city of Samaria and proclaimed to them the Christ.',
    'john 9:4': '4 We must work the works of him who sent me while it is day; night is coming, when no one can work.',
    'matt 1:18-21': '18 Now the birth of Jesus Christ took place in this way. When his mother Mary had been betrothed to Joseph, before they came together she was found to be with child from the Holy Spirit. 19 And her husband Joseph, being a just man and unwilling to put her to shame, resolved to divorce her quietly. 20 But as he considered these things, behold, an angel of the Lord appeared to him in a dream, saying, “Joseph, son of David, do not fear to take Mary as your wife, for that which is conceived in her is from the Holy Spirit. 21 She will bear a son, and you shall call his name Jesus, for he will save his people from their sins.”',
    'acts 26:1-29': '1 So Agrippa said to Paul, “You have permission to speak for yourself.” Then Paul stretched out his hand and made his defense: 2 “I consider myself fortunate that it is before you, King Agrippa, I am going to make my defense today against all the accusations of the Jews, 3 especially because you are familiar with all the customs and controversies of the Jews. Therefore I beg you to listen to me patiently. 4 “My manner of life from my youth, spent from the beginning among my own nation and in Jerusalem, is known by all the Jews. 5 They have known for a long time, if they are willing to testify, that according to the strictest party of our religion I have lived as a Pharisee. 6 And now I stand here on trial because of my hope in the promise made by God to our fathers, 7 to which our twelve tribes hope to attain, as they earnestly worship night and day. And for this hope I am accused by Jews, O king! 8 Why is it thought incredible by any of you that God raises the dead? 9 “I myself was convinced that I ought to do many things in opposing the name of Jesus of Nazareth. 10 And I did so in Jerusalem. I not only locked up many of the saints in prison after receiving authority from the chief priests, but when they were put to death I cast my vote against them. 11 And I punished them often in all the synagogues and tried to make them blaspheme, and in raging fury against them I persecuted them even to foreign cities. 12 “In this connection I journeyed to Damascus with the authority and commission of the chief priests. 13 At midday, O king, I saw on the way a light from heaven, brighter than the sun, that shone around me and those who journeyed with me. 14 And when we had all fallen to the ground, I heard a voice saying to me in the Hebrew language, ‘Saul, Saul, why are you persecuting me? It is hard for you to kick against the goads.’ 15 And I said, ‘Who are you, Lord?’ And the Lord said, ‘I am Jesus whom you are persecuting. 16 But rise and stand upon your feet, for I have appeared to you for this purpose, to appoint you as a servant and witness to the things in which you have seen me and to those in which I will appear to you, 17 delivering you from your people and from the Gentiles—to whom I am sending you 18 to open their eyes, so that they may turn from darkness to light and from the power of Satan to God, that they may receive forgiveness of sins and a place among those who are sanctified by faith in me.’ 19 “Therefore, O King Agrippa, I was not disobedient to the heavenly vision, 20 but declared first to those in Damascus, then in Jerusalem and throughout all the region of Judea, and also to the Gentiles, that they should repent and turn to God, performing deeds in keeping with their repentance. 21 For this reason the Jews seized me in the temple and tried to kill me. 22 To this day I have had the help that comes from God, and so I stand here testifying both to small and great, saying nothing but what the prophets and Moses said would come to pass: 23 that the Christ must suffer and that, by being the first to rise from the dead, he would proclaim light both to our people and to the Gentiles.” 24 And as he was saying these things in his defense, Festus said with a loud voice, “Paul, you are out of your mind; your great learning is driving you out of your mind.” 25 But Paul said, “I am not out of my mind, most excellent Festus, but I am speaking true and rational words. 26 For the king knows about these things, and to him I speak boldly. For I am persuaded that none of these things has escaped his notice, for this has not been done in a corner. 27 King Agrippa, do you believe the prophets? I know that you believe.” 28 And Agrippa said to Paul, “In a short time would you persuade me to be a Christian?” 29 And Paul said, “Whether short or long, I would to God that not only you but also all who hear me this day might become such as I am—except for these chains.”',
    'matt 16:17-20': '17 And Jesus answered him, “Blessed are you, Simon Bar-Jonah! For flesh and blood has not revealed this to you, but my Father who is in heaven. 18 And I tell you, you are Peter, and on this rock I will build my church, and the gates of hell shall not prevail against it. 19 I will give you the keys of the kingdom of heaven, and whatever you bind on earth shall be bound in heaven, and whatever you loose on earth shall be loosed in heaven.” 20 Then he strictly charged the disciples to tell no one that he was the Christ.',
    'luke 10:17-20': '17 The seventy-two returned with joy, saying, “Lord, even the demons are subject to us in your name!” 18 And he said to them, “I saw Satan fall like lightning from heaven. 19 Behold, I have given you authority to tread on serpents and scorpions, and over all the power of the enemy, and nothing shall hurt you. 20 Nevertheless, do not rejoice in this, that the spirits are subject to you, but rejoice that your names are written in heaven.”',
    'daniel 12:3': '3 And those who are wise shall shine like the brightness of the sky above; and those who turn many to righteousness, like the stars forever and ever.',
    'proverbs 11:30': '30 The fruit of the righteous is a tree of life, and whoever captures souls is wise.',
    'john 4:36': '36 Already the one who reaps is receiving wages and gathering fruit for eternal life, so that sower and reaper may rejoice together.',
    'amos 6:1': '1 “Woe to those who are at ease in Zion, and to those who feel secure on the mountain of Samaria, the notable men of the first of the nations, to whom the house of Israel comes!”',
    'proverbs 10:5': '5 He who gathers in summer is a prudent son, but he who sleeps in harvest is a son who brings shame.',
    'acts 4:31-33': '31 And when they had prayed, the place in which they were gathered together was shaken, and they were all filled with the Holy Spirit and continued to speak the word of God with boldness. 32 Now the full number of those who believed were of one heart and soul, and no one said that any of the things that belonged to him was his own, but they had everything in common. 33 And with great power the apostles were giving their testimony to the resurrection of the Lord Jesus, and great grace was upon them all.',
    '1 corinthians 10:33': '33 just as I try to please everyone in everything I do, not seeking my own advantage, but that of many, that they may be saved.',
    '1 corinthians 11:1': '1 Be imitators of me, as I am of Christ.',
    'matt 9:36': '36 When he saw the crowds, he had compassion for them, because they were harassed and helpless, like sheep without a shepherd.',
    'psalm 90:4': '4 For a thousand years in your sight are but as yesterday when it is past, or as a watch in the night.',
    'matt 6:33': '33 But seek first the kingdom of God and his righteousness, and all these things will be added to you.',

    // Study 9
    'psalm 35:27': '27 Let those who delight in my righteousness shout for joy and be glad and say evermore, “Great is the Lord, who delights in the welfare of his servant!”',
    'genesis 24:34-35': '34 So he said, “I am Abraham’s servant. 35 The Lord has greatly blessed my master, and he has become great. He has given him flocks and herds, silver and gold, male servants and female servants, camels and donkeys.”',
    'malachi 3:8-12': '8 Will man rob God? Yet you are robbing me. But you say, ‘How have we robbed you?’ In your tithes and contributions. 9 You are cursed with a curse, for you are robbing me, the whole nation of you. 10 Bring the full tithe into the storehouse, that there may be food in my house. And thereby put me to the test, says the Lord of hosts, if I will not open the windows of heaven for you and pour down a blessing until there is no more need. 11 I will rebuke the devourer for you, so that it will not destroy the fruits of your soil, and your vine in the field shall not fail to bear, says the Lord of hosts. 12 Then all nations will call you blessed, for you will be a land of delight, says the Lord of hosts.',
    'malachi 3:10': '10 Bring the full tithe into the storehouse, that there may be food in my house. And thereby put me to the test, says the Lord of hosts, if I will not open the windows of heaven for you and pour down a blessing until there is no more need.',
    'malachi 3:9': '9 You are cursed with a curse, for you are robbing me, the whole nation of you.',
    'numbers 18:20-21': '20 And the Lord said to Aaron, “You shall have no inheritance in their land, neither shall you have any portion among them. I am your portion and your inheritance among the people of Israel. 21 “To the Levites I have given every tithe in Israel for an inheritance, in return for their service that they do, their service in the tent of meeting.”',
    'luke 6:38': '38 give, and it will be given to you. Good measure, pressed down, shaken together, running over, will be put into your lap. For with the measure you use it will be measured back to you.”',
    'proverbs 11:25': '25 Whoever brings blessing will be enriched, and one who waters will himself be watered.',
    'matt 5:23-24': '23 So if you are offering your gift at the altar and there remember that your brother has something against you, 24 leave your gift there before the altar and go. First be reconciled to your brother, and then come and offer your gift.',
    'acts 5:1-9': '1 But a man named Ananias, with his wife Sapphira, sold a piece of property, 2 and with his wife’s knowledge he kept back for himself part of the proceeds and brought only a part of it and laid it at the apostles’ feet. 3 But Peter said, “Ananias, why has Satan filled your heart to lie to the Holy Spirit and to keep back for yourself part of the proceeds of the land? 4 While it remained unsold, did it not remain your own? And after it was sold, was it not at your disposal? Why is it that you have contrived this deed in your heart? You have not lied to man but to God.” 5 When Ananias heard these words, he fell down and breathed his last. And great fear came upon all who heard of it. 6 The young men rose and wrapped him up and carried him out and buried him. 7 After an interval of about three hours his wife came in, not knowing what had happened. 8 And Peter said to her, “Tell me whether you sold the land for so much.” And she said, “Yes, for so much.” 9 But Peter said to her, “How is it that you have agreed together to test the Spirit of the Lord? Behold, the feet of those who have buried your husband are at the door, and they will carry you out.”',
    'proverbs 24:3-4': '3 By wisdom a house is built, and by understanding it is established; 4 by knowledge the rooms are filled with all precious and pleasant riches.',

    // Study 10
    'exodus 9:1': '1 Then the Lord said to Moses, “Go in to Pharaoh and say to him, ‘Thus says the Lord, the God of the Hebrews, “Let my people go, that they may serve me.”',
    'deuteronomy 6:13': '13 It is the Lord your God you shall fear. Him you shall serve and by his name you shall swear.',
    'luke 1:68-75': '68 “Blessed be the Lord God of Israel, for he has visited and redeemed his people 69 and has raised up a horn of salvation for us in the house of his servant David, 70 as he spoke by the mouth of his holy prophets from of old, 71 that we should be saved from our enemies and from the hand of all who hate us; 72 to show the mercy promised to our fathers and to remember his holy covenant, 73 the oath that he swore to our father Abraham, to grant us 74 that we, being delivered from the hand of our enemies, might serve him without fear, 75 in holiness and righteousness before him all our days.”',
    'matt 6:9-10': '9 Pray then like this: “Our Father in heaven, hallowed be your name. 10 Your kingdom come, your will be done, on earth as it is in heaven.”',
    'matt 21:28-31': '28 “What do you think? A man had two sons. And he went to the first and said, ‘Son, go and work in the vineyard today.’ 29 And he answered, ‘I will not,’ but afterward he changed his mind and went. 30 And he went to the other son and said the same. And he answered, ‘I go, sir,’ but did not go. 31 Which of the two did the will of his father?” They said, “The first.” Jesus said to them, “Truly, I say to you, the tax collectors and the prostitutes go into the kingdom of God before you.”',
    'psalm 74:12': '12 Yet God my King is from of old, working salvation in the midst of the earth.',
    'psalm 11:1-2': '1 In the Lord I take refuge; how can you say to my soul, “Flee like a bird to your mountain, 2 for behold, the wicked bend the bow; they have fitted their arrow to the string to shoot in the dark at the upright in heart;”',
    'luke 19:12-27': '12 He said therefore, “A nobleman went into a far country to receive for himself a kingdom and then return. 13 Calling ten of his servants, he gave them ten minas, and said to them, ‘Engage in business until I come.’ 14 But his citizens hated him and sent a delegation after him, saying, ‘We do not want this man to reign over us.’ 15 When he returned, having received the kingdom, he ordered these servants to whom he had given the money to be called to him, that he might know what they had gained by doing business. 16 The first came before him, saying, ‘Lord, your mina has made ten minas more.’ 17 And he said to him, ‘Well done, good servant! Because you have been faithful in a very little, you shall have authority over ten cities.’ 18 And the second came, saying, ‘Lord, your mina has made five minas.’ 19 And he said to him, ‘And you are to be over five cities.’ 20 Then another came, saying, ‘Lord, here is your mina, which I kept laid away in a handkerchief; 21 for I was afraid of you, because you are a severe man. You take what you did not deposit, and reap what you did not sow.’ 22 He said to him, ‘I will condemn you with your own words, you wicked servant! You knew that I was a severe man, taking what I did not deposit and reaping what I did not sow? 23 Why then did you not put my money in the bank, and at my coming I might have collected it with interest?’ 24 And he said to those who stood by, ‘Take the mina from him, and give it to the one who has the ten minas.’ 25 And they said to him, ‘Lord, he has ten minas!’ 26 ‘I tell you that to everyone who has, more will be given, but from the one who has not, even what he has will be taken away. 27 But as for these enemies of mine, who did not want me to reign over them, bring them here and slaughter them before me.’”',
    'deuteronomy 10:20': '20 You shall fear the Lord your God. You shall serve him and hold fast to him, and by his name you shall swear.',
    'joshua 24:14-15': '14 “Now therefore fear the Lord and serve him in sincerity and in faithfulness. Put away the gods that your fathers served beyond the River and in Egypt, and serve the Lord. 15 And if it is evil in your eyes to serve the Lord, choose this day whom you will serve, whether the gods your fathers served in the region beyond the River, or the gods of the Amorites in whose land you dwell. But as for me and my house, we will serve the Lord.”',
    'romans 6:18': '18 and, having been set free from sin, have become slaves of righteousness.',
    'luke 11:24-26': '24 “When the unclean spirit has gone out of a person, it passes through waterless places seeking rest, and finding none it says, ‘I will return to my house from which I came.’ 25 And when it comes, it finds the house swept and put in order. 26 Then it goes and brings seven other spirits more evil than itself, and they enter and dwell there. And the last state of that person is worse than the first.”',
    '1 samuel 1:26-28': '26 And she said, “Oh, my lord! As you live, my lord, I am the woman who was standing here in your presence, praying to the Lord. 27 For this child I prayed, and the Lord has granted me my petition that I made to him. 28 Therefore I have lent him to the Lord. As long as he lives, he is lent to the Lord.” And he worshiped the Lord there.',
    '1 samuel 2:11': '11 Then Elkanah went home to Ramah. And the boy was ministering to the Lord in the presence of Eli the priest.',
    'matt 27:57-58': '57 When it was evening, there came a rich man from Arimathea, named Joseph, who also was a disciple of Jesus. 58 He went to Pilate and asked for the body of Jesus. Then Pilate ordered it to be given to him.',
    'matt 22:16': '16 And they sent their disciples to him, along with the Herodians, saying, “Teacher, we know that you are true and teach the way of God truthfully, and you do not care about anyone’s opinion, for you are not swayed by appearances.”',
    'isaiah 30:20-21': '20 And though the Lord give you the bread of adversity and the water of affliction, yet your Teacher will not hide himself anymore, but your eyes shall see your Teacher. 21 And your ears shall hear a word behind you, saying, “This is the way, walk in it,” when you turn to the right or when you turn to the left.',
    'acts 18:25-26': '25 He had been instructed in the way of the Lord. And being fervent in spirit, he spoke and taught accurately the things concerning Jesus, though he knew only the baptism of John. 26 He began to speak boldly in the synagogue, but when Priscilla and Aquila heard him, they took him aside and explained to him the way of God more accurately.',
    'matt 9:35-38': '35 And Jesus went throughout all the cities and villages, teaching in their synagogues and proclaiming the gospel of the kingdom and healing every disease and every affliction. 36 When he saw the crowds, he had compassion for them, because they were harassed and helpless, like sheep without a shepherd. 37 Then he said to his disciples, “The harvest is plentiful, but the laborers are few; 38 therefore pray earnestly to the Lord of the harvest to send out laborers into his harvest.”',
    'jeremiah 3:1': '1 “If a man divorces his wife and she goes from him and becomes another man’s wife, will he return to her? Would not that land be greatly polluted? You have played the whore with many lovers; and would you return to me? declares the Lord.”',
    'acts 18:24-28': '24 Now a Jew named Apollos, a native of Alexandria, came to Ephesus. He was an eloquent man, competent in the Scriptures. 25 He had been instructed in the way of the Lord. And being fervent in spirit, he spoke and taught accurately the things concerning Jesus, though he knew only the baptism of John. 26 He began to speak boldly in the synagogue, but when Priscilla and Aquila heard him, they took him aside and explained to him the way of God more accurately. 27 And when he wished to cross to Achaia, the brothers encouraged him and wrote to the disciples to welcome him. When he arrived, he greatly helped those who through grace had believed, 28 for he powerfully refuted the Jews in public, showing by the Scriptures that the Christ was Jesus.',
    'proverbs 20:29': '29 The glory of young men is their strength, but the splendor of old men is their gray hair.',
    'deuteronomy 10:12': '12 “And now, Israel, what does the Lord your God require of you, but to fear the Lord your God, to walk in all his ways, to love him, to serve the Lord your God with all your heart and with all your soul,”',
    'matt 6:24': '24 “No one can serve two masters, for either he will hate the one and love the other, or he will be devoted to the one and despise the other. You cannot serve God and money.”',
    'ecclesiastes 9:10': '10 Whatever your hand finds to do, do it with your might, for there is no work or thought or knowledge or wisdom in Sheol, to which you are going.',
    'matt 9:37-38': '37 Then he said to his disciples, “The harvest is plentiful, but the laborers are few; 38 therefore pray earnestly to the Lord of the harvest to send out laborers into his harvest.”',
    'matt 20:1-8': '1 “For the kingdom of heaven is like a master of a house who went out early in the morning to hire laborers for his vineyard. 2 After agreeing with the laborers for a denarius a day, he sent them into his vineyard. 3 And going out about the third hour he saw others standing idle in the marketplace, 4 and to them he said, ‘You go into the vineyard too, and whatever is right I will give you.’ 5 So they went. Going out again about the sixth hour and the ninth hour, he did the same. 6 And about the eleventh hour he went out and found others standing. And he said to them, ‘Why do you stand here idle all day?’ 7 They said to him, ‘Because no one has hired us.’ He said to them, ‘You go into the vineyard too.’ 8 And when evening came, the owner of the vineyard said to his foreman, ‘Call the laborers and pay them their wages, beginning with the last, up to the first.’”',
    'psalm 22:30': '30 Posterity shall serve him; it shall be told of the Lord to the coming generation;'
};

const DEFAULT_VERSE = '“All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness.” 2 Timothy 3:16';

// Helper function to normalize book names (unchanged)
function normalizeReference(ref) {
    if (!ref) return '';
    
    // Convert to string and trim
    let normalized = String(ref).trim();
    
    // Remove extra spaces
    normalized = normalized.replace(/\s+/g, ' ');
    
    // Handle book abbreviations
    const bookMap = {
        'gen': 'genesis', 'ge': 'genesis',
        'ex': 'exodus', 'exo': 'exodus',
        'lev': 'leviticus', 'le': 'leviticus',
        'num': 'numbers', 'nu': 'numbers',
        'deut': 'deuteronomy', 'de': 'deuteronomy',
        'josh': 'joshua', 'jos': 'joshua',
        'judg': 'judges', 'jdg': 'judges',
        'ruth': 'ruth', 'rth': 'ruth', 'ru': 'ruth',
        '1 sam': '1 samuel', '1sam': '1 samuel',
        '2 sam': '2 samuel', '2sam': '2 samuel',
        '1 kgs': '1 kings', '1kgs': '1 kings',
        '2 kgs': '2 kings', '2kgs': '2 kings',
        '1 chron': '1 chronicles', '1chron': '1 chronicles',
        '2 chron': '2 chronicles', '2chron': '2 chronicles',
        'ezra': 'ezra', 'ezr': 'ezra',
        'neh': 'nehemiah',
        'est': 'esther',
        'job': 'job',
        'ps': 'psalm', 'psa': 'psalm', 'psalms': 'psalm',
        'prov': 'proverbs', 'pro': 'proverbs', 'pr': 'proverbs',
        'eccl': 'ecclesiastes', 'ecc': 'ecclesiastes',
        'song': 'song of solomon', 'sos': 'song of solomon',
        'isa': 'isaiah', 'is': 'isaiah',
        'jer': 'jeremiah', 'je': 'jeremiah',
        'lam': 'lamentations', 'la': 'lamentations',
        'ezek': 'ezekiel', 'eze': 'ezekiel',
        'dan': 'daniel', 'da': 'daniel',
        'hos': 'hosea', 'ho': 'hosea',
        'joel': 'joel', 'joe': 'joel', 'jl': 'joel',
        'amos': 'amos', 'am': 'amos',
        'obad': 'obadiah', 'ob': 'obadiah',
        'jonah': 'jonah', 'jon': 'jonah', 'jnh': 'jonah',
        'mic': 'micah', 'mi': 'micah',
        'nah': 'nahum', 'na': 'nahum',
        'hab': 'habakkuk', 'hb': 'habakkuk',
        'zeph': 'zephaniah', 'zep': 'zephaniah', 'zp': 'zephaniah',
        'hag': 'haggai', 'hg': 'haggai',
        'zech': 'zechariah', 'zec': 'zechariah', 'zc': 'zechariah',
        'mal': 'malachi', 'ml': 'malachi',
        'matt': 'matthew', 'mt': 'matthew',
        'mark': 'mark', 'mk': 'mark', 'mr': 'mark',
        'luke': 'luke', 'lk': 'luke', 'lu': 'luke',
        'john': 'john', 'jn': 'john', 'jhn': 'john',
        'acts': 'acts', 'ac': 'acts',
        'rom': 'romans', 'ro': 'romans',
        '1 cor': '1 corinthians', '1cor': '1 corinthians',
        '2 cor': '2 corinthians', '2cor': '2 corinthians',
        'gal': 'galatians', 'ga': 'galatians',
        'eph': 'ephesians', 'ep': 'ephesians',
        'phil': 'philippians', 'php': 'philippians',
        'col': 'colossians', 'co': 'colossians',
        '1 thess': '1 thessalonians', '1thess': '1 thessalonians',
        '2 thess': '2 thessalonians', '2thess': '2 thessalonians',
        '1 tim': '1 timothy', '1tim': '1 timothy',
        '2 tim': '2 timothy', '2tim': '2 timothy',
        'titus': 'titus', 'tit': 'titus',
        'philem': 'philemon', 'phm': 'philemon',
        'heb': 'hebrews',
        'james': 'james', 'jas': 'james', 'jm': 'james',
        '1 pet': '1 peter', '1pet': '1 peter',
        '2 pet': '2 peter', '2pet': '2 peter',
        '1 john': '1 john', '1jn': '1 john',
        '2 john': '2 john', '2jn': '2 john',
        '3 john': '3 john', '3jn': '3 john',
        'jude': 'jude',
        'rev': 'revelation', 're': 'revelation'
    };
    
    // Check for abbreviations at the beginning
    const lowerRef = normalized.toLowerCase();
    for (let [abbr, full] of Object.entries(bookMap)) {
        if (lowerRef.startsWith(abbr + ' ')) {
            normalized = full + normalized.substring(abbr.length);
            break;
        }
    }
    
    return normalized.toLowerCase();
}

// Helper function to get Bible text (unchanged)
function getBibleText(ref) {
    if (!ref) return 'No reference provided.';
    
    try {
        // Normalize the reference
        let key = normalizeReference(ref);
        
        // Try direct match first
        if (bibleDB[key]) {
            return bibleDB[key];
        }
        
        // Try to find a partial match (for references that might be formatted differently)
        for (let [k, v] of Object.entries(bibleDB)) {
            // Check if the keys are similar (ignoring minor differences)
            if (k.includes(key) || key.includes(k)) {
                return v;
            }
            
            // Check if the book and chapter match (for verse ranges)
            const keyParts = k.split(' ');
            const refParts = key.split(' ');
            
            if (keyParts.length >= 2 && refParts.length >= 2) {
                const bookMatch = keyParts[0] === refParts[0];
                const chapterMatch = keyParts[1].split(':')[0] === refParts[1].split(':')[0];
                
                if (bookMatch && chapterMatch) {
                    return v;
                }
            }
        }
        
        // Return a helpful message if not found
        return `🔍 "${ref}" not found in local library. Available verses include: Genesis 1:26-31, Psalm 8:3-8, Romans 3:23, Romans 5:8, Romans 6:23, Romans 8:1, Romans 10:9-10, 1 Corinthians 13, Galatians 5:22-23, Ephesians 2:8-9, and many more.`;
    } catch (error) {
        console.error('Error getting Bible text:', error);
        return `Error loading verse "${ref}". Please try again.`;
    }
}