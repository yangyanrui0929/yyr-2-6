// ??????????????????????????????
const GameData = {
    programTypes: [
        { id: 'music', name: '🎵 音乐节目', effects: { morale: 5, noise: 3, fatigue: -2 }, power: 5, desc: '播放轻松音乐' },
        { id: 'news', name: '📰 新闻播报', effects: { morale: 3, rumor: -5, trust: 5 }, power: 8, desc: '播报真实新闻' },
        { id: 'story', name: '📖 故事时间', effects: { morale: 8, fatigue: -5 }, power: 4, desc: '讲述精彩故事' },
        { id: 'education', name: '📚 知识讲座', effects: { morale: 4, trust: 8 }, power: 6, desc: '科普生存知识' },
        { id: 'interview', name: '🎙️ 幸存者访谈', effects: { morale: 6, trust: 10, rumor: -8 }, power: 10, desc: '采访幸存者' },
        { id: 'weather', name: '🌤️ 天气预报', effects: { morale: 2, trust: 3 }, power: 3, desc: '播报天气情况' },
        { id: 'silent', name: '🔇 静默时段', effects: { fatigue: -10, noise: -10 }, power: 1, desc: '关闭广播休息' },
        { id: 'emergency', name: '🚨 紧急广播', effects: { morale: -5, rumor: -15, trust: 15 }, power: 15, desc: '发布紧急通知' }
    ],

    questionBank: [
        {
            question: '听众问："外面的辐射情况怎么样了？我想出去寻找物资。"',
            options: [
                { text: '目前辐射较高，建议等待几日再行动', correct: true, effects: { trust: 5, morale: -2 } },
                { text: '辐射已经很安全了，随时可以出去', correct: false, effects: { trust: -10, rumor: 10 } },
                { text: '不清楚，你们自己看着办吧', correct: false, effects: { trust: -5, morale: -3 } }
            ]
        },
        {
            question: '听众问："听说东边的避难所有充足的食物，这是真的吗？"',
            options: [
                { text: '我们正在核实，请勿轻信谣言', correct: true, effects: { trust: 5, rumor: -5 } },
                { text: '没错，大家赶紧往东边去！', correct: false, effects: { trust: -15, rumor: 15, morale: -10 } },
                { text: '那边是陷阱，千万别去！', correct: false, effects: { trust: -8, rumor: 5 } }
            ]
        },
        {
            question: '听众问："饮用水应该怎么处理才安全？"',
            options: [
                { text: '建议煮沸后再饮用，或使用净水片', correct: true, effects: { trust: 8, morale: 3 } },
                { text: '看起来干净的水可以直接喝', correct: false, effects: { trust: -10, morale: -5 } },
                { text: '我不是专家，不知道', correct: false, effects: { trust: -3 } }
            ]
        },
        {
            question: '听众问："我的家人还在外面，我应该去找他们吗？"',
            options: [
                { text: '请先保持冷静，我们可以帮你广播寻人', correct: true, effects: { morale: 5, trust: 10 } },
                { text: '别去找了，他们肯定已经...', correct: false, effects: { morale: -15, trust: -10 } },
                { text: '赶紧去，晚了就来不及了！', correct: false, effects: { morale: -5, rumor: 5 } }
            ]
        },
        {
            question: '听众问："晚上总是听到奇怪的声音，是怪物吗？"',
            options: [
                { text: '可能是风声或建筑晃动，保持警惕但不必恐慌', correct: true, effects: { morale: 3, rumor: -8 } },
                { text: '是的！很危险，大家要小心！', correct: false, effects: { rumor: 15, morale: -10 } },
                { text: '我也听到了，太可怕了...', correct: false, effects: { rumor: 10, morale: -8 } }
            ]
        },
        {
            question: '听众问："什么时候才能恢复正常生活？"',
            options: [
                { text: '我们正在努力，保持希望，互相帮助', correct: true, effects: { morale: 10, trust: 5 } },
                { text: '永远不可能了，接受现实吧', correct: false, effects: { morale: -20, trust: -15 } },
                { text: '再过一个月就好了，我保证', correct: false, effects: { trust: -10, rumor: 5 } }
            ]
        },
        {
            question: '听众问："电池快用完了，有什么省电的方法吗？"',
            options: [
                { text: '关闭不必要的设备，改用手动照明', correct: true, effects: { trust: 8, morale: 2 } },
                { text: '尽情用吧，没电了再说', correct: false, effects: { trust: -5 } },
                { text: '可以用人力发电机，锻炼身体', correct: true, effects: { trust: 6, morale: 3 } }
            ]
        },
        {
            question: '听众问："有人说政府已经抛弃我们了，是真的吗？"',
            options: [
                { text: '目前没有官方消息，请不要传播未经证实的信息', correct: true, effects: { rumor: -10, trust: 8 } },
                { text: '是的，我们只能靠自己了', correct: false, effects: { rumor: 10, morale: -15 } },
                { text: '政府很快会来救我们的，耐心等待', correct: false, effects: { trust: -8, rumor: 5 } }
            ]
        },
        {
            question: '听众问："孩子一直哭，我该怎么安抚他？"',
            options: [
                { text: '抱着他轻声说话，给他讲故事', correct: true, effects: { morale: 8, trust: 5 } },
                { text: '让他哭，哭累了就好了', correct: false, effects: { morale: -5, trust: -3 } },
                { text: '给他点吃的，转移注意力', correct: true, effects: { morale: 5, trust: 3 } }
            ]
        },
        {
            question: '听众问："我发烧了，是不是被感染了？"',
            options: [
                { text: '先隔离观察，多喝水，如有其他症状及时告知', correct: true, effects: { trust: 10, rumor: -5 } },
                { text: '完了，你肯定被感染了！', correct: false, effects: { rumor: 15, morale: -10 } },
                { text: '别担心，只是普通感冒', correct: false, effects: { trust: -5, rumor: 8 } }
            ]
        }
    ],

    broadcastMessages: [
        { id: 'safe_zone', title: '📍 安全区通知', content: '城西区已确认安全，幸存者可前往临时避难所。', effects: { morale: 8, trust: 10, rumor: -5 }, power: 10 },
        { id: 'food_depot', title: '🍞 物资发放', content: '今日下午三点在中心广场发放应急物资，请携带身份证明。', effects: { morale: 12, trust: 8 }, power: 8 },
        { id: 'danger_warning', title: '⚠️ 危险警告', content: '工业区发现不明泄漏，请所有居民远离该区域。', effects: { morale: -3, trust: 15, rumor: -10 }, power: 12 },
        { id: 'rescue_team', title: '🚑 救援队消息', content: '搜救队已救出12名被困幸存者，正在送往医疗点。', effects: { morale: 15, trust: 12 }, power: 8 },
        { id: 'water_supply', title: '💧 供水恢复', content: '城东片区供水已恢复，请节约用水。', effects: { morale: 10, trust: 8 }, power: 6 },
        { id: 'curfew', title: '🌙 宵禁通知', content: '今晚十点至明日六点实行宵禁，请勿外出。', effects: { morale: -5, trust: 5, rumor: 5 }, power: 5 },
        { id: 'missing_person', title: '🔍 寻人启事', content: '寻找5岁女童小雨，穿红色外套，知情者请联系广播站。', effects: { morale: 3, trust: 10 }, power: 7 },
        { id: 'weather_alert', title: '🌪️ 天气预警', content: '预计明日有强暴雨，请做好防护准备。', effects: { morale: -2, trust: 12 }, power: 6 },
        { id: 'medical_help', title: '🏥 医疗援助', content: '临时医疗点24小时开放，有需要的居民可前往就诊。', effects: { morale: 8, trust: 10 }, power: 7 },
        { id: 'power_restore', title: '⚡ 电力恢复', content: '城南片区今晚八点恢复供电。', effects: { morale: 12, trust: 10 }, power: 5 }
    ],

    equipmentList: [
        { id: 'transmitter', name: '📡 主发射器', condition: 85, maxCondition: 100, repairCost: 3, repairTime: 2, effect: '广播范围' },
        { id: 'antenna', name: '📶 信号天线', condition: 70, maxCondition: 100, repairCost: 2, repairTime: 1, effect: '信号强度' },
        { id: 'generator', name: '🔋 备用发电机', condition: 90, maxCondition: 100, repairCost: 4, repairTime: 2, effect: '电力供应' },
        { id: 'mixer', name: '🎚️ 音频控制台', condition: 75, maxCondition: 100, repairCost: 2, repairTime: 1, effect: '音质效果' },
        { id: 'ups', name: '🔌 UPS电源', condition: 65, maxCondition: 100, repairCost: 3, repairTime: 1, effect: '电力稳定' }
    ],

    districts: [
        { id: 'east', name: '城东', trust: 60 },
        { id: 'west', name: '城西', trust: 50 },
        { id: 'south', name: '城南', trust: 55 },
        { id: 'north', name: '城北', trust: 45 },
        { id: 'center', name: '市中心', trust: 70 }
    ],

    survivorNames: ['李明', '王芳', '张伟', '刘洋', '陈静', '杨帆', '赵磊', '周婷', '吴强', '郑雪'],
    survivorSkills: ['维修', '医疗', '电力', '通讯', '搜索'],

    callers: [
        {
            id: 'caller_01',
            name: '张阿姨',
            avatar: '👩',
            district: 'east',
            baseMood: 50,
            personality: 'anxious',
            background: '独自照顾生病的老伴，最近物资短缺',
            dialogueTree: {
                start: {
                    text: '喂喂？是广播站吗？我...我是城东的张阿姨...（声音颤抖）',
                    emotionChange: { panic: 10 },
                    branches: {
                        comfort: {
                            text: '阿姨您好，我是广播站的接线员，您慢慢说，发生什么事了？',
                            response: '呜...我家老头子发烧好几天了，药也吃完了...我听说城西有医疗点，但是外面那么乱...',
                            emotionChange: { panic: -5, trust: 10 },
                            next: 'needs_medicine'
                        },
                        question: {
                            text: '请先说明您的身份和所在位置，发生什么紧急情况？',
                            response: '我...我叫张桂兰，住在城东3号楼...我老伴他...（突然咳嗽声）',
                            emotionChange: { panic: 15, trust: -5 },
                            next: 'needs_medicine'
                        }
                    }
                },
                needs_medicine: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '阿姨您别着急，我们会想办法帮您的。您老伴现在体温多少？还有其他症状吗？',
                            response: '谢谢你...（情绪稍微稳定）他烧到39度多，一直咳嗽...我这里还有点退烧药，但不够了...',
                            emotionChange: { panic: -10, trust: 15 },
                            next: 'gather_info'
                        },
                        question: {
                            text: '您为什么不自己去医疗点？您邻居能帮忙吗？',
                            response: '（声音又开始颤抖）外面...外面听说有抢东西的...我不敢出去...邻居们都躲起来了...',
                            emotionChange: { panic: 20, trust: -10 },
                            next: 'gather_info'
                        },
                        broadcast: {
                            text: '各位听众，这里有一位城东的张阿姨，她的老伴发烧急需药品。如果附近有医生或者有余药的居民，请联系我们！',
                            response: '（听到广播后沉默片刻）你...你们就这样把我的事广播出去了？会不会有人来找麻烦？',
                            emotionChange: { panic: 25, trust: -20 },
                            next: 'broadcast_reaction'
                        }
                    }
                },
                gather_info: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '阿姨，您详细说一下您家的具体位置和您老伴的情况，我们帮您联系救援队。',
                            response: '城东3号楼5单元201...他叫王建国，今年68岁...有慢性支气管炎...（突然电话那头传来另一个声音）',
                            emotionChange: { panic: -5, trust: 20 },
                            next: 'interruption'
                        },
                        question: {
                            text: '您之前联系过救援队吗？您有没有备用的联系方式？',
                            response: '打过...但是没人接...（开始哭泣）我真的不知道该怎么办了...',
                            emotionChange: { panic: 15, trust: -5 },
                            next: 'interruption'
                        },
                        private: {
                            text: '阿姨，我们转入私聊吧，这样您可以放心地告诉我具体情况，我们不会公开您的信息。',
                            response: '（松了口气）好好好...谢谢你...城东3号楼5单元201...我老伴叫王建国...',
                            emotionChange: { panic: -15, trust: 25 },
                            next: 'private_info'
                        }
                    }
                },
                interruption: {
                    text: null,
                    interruption: {
                        type: 'other_voice',
                        text: '（背景传来一个男人的声音）老婆子！你在跟谁打电话？是不是又在胡说八道！',
                        emotionChange: { panic: 30 }
                    },
                    branches: {
                        comfort: {
                            text: '阿姨别慌，您先把情况告诉我们，我们会帮您的。那位是您老伴吗？',
                            response: '（捂住话筒小声说）是...是他...他不让我打电话求助...说会引来坏人...（电话开始有杂音）',
                            emotionChange: { panic: 10, trust: 10 },
                            next: 'signal_issue'
                        },
                        question: {
                            text: '阿姨，让您老伴跟我们说话好吗？我们需要了解更多情况。',
                            response: '不行不行！他会生气的...（电话杂音变大）滋...滋...',
                            emotionChange: { panic: 20, trust: -10 },
                            next: 'signal_issue'
                        },
                        hangup: {
                            text: null,
                            response: null,
                            emotionChange: { trust: -30 },
                            next: 'call_ended_bad'
                        }
                    }
                },
                signal_issue: {
                    text: null,
                    interruption: {
                        type: 'signal',
                        text: '（电话杂音越来越大）滋...滋...听得到吗...滋...',
                        emotionChange: { panic: 20 }
                    },
                    branches: {
                        comfort: {
                            text: '阿姨！您能听到我说话吗？请保持冷静！您的地址我们已经记下了！',
                            response: '（断断续续）谢谢...滋...3号楼...滋...拜托了...滋...（电话挂断）',
                            emotionChange: { panic: -10, trust: 15 },
                            next: 'call_ended_good'
                        },
                        question: {
                            text: '喂？喂？信号不好，请大声点！您在哪个区？',
                            response: '城东...滋...3号楼...滋...（电话挂断）',
                            emotionChange: { trust: 5 },
                            next: 'call_ended_neutral'
                        },
                        hangup: {
                            text: null,
                            response: null,
                            emotionChange: { trust: -20 },
                            next: 'call_ended_bad'
                        }
                    }
                },
                broadcast_reaction: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '阿姨，公开您的情况是为了让更多人能帮助您。您放心，我们不会透露您的具体住址。',
                            response: '（沉默片刻）...好吧...谢谢你...我家老头子真的需要帮助...',
                            emotionChange: { panic: -10, trust: 15 },
                            next: 'call_ended_good'
                        },
                        hangup: {
                            text: null,
                            response: '（愤怒地）你们怎么能这样！（挂断电话）',
                            emotionChange: { panic: 20, trust: -40 },
                            next: 'call_ended_bad'
                        }
                    }
                },
                private_info: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '好的阿姨，信息我们都记下了。我们会立即联系救援队前往您的地址，请您保持电话畅通。',
                            response: '（哽咽）谢谢...谢谢你们...我真的不知道该怎么办了...',
                            emotionChange: { panic: -20, trust: 30 },
                            next: 'call_ended_good'
                        },
                        question: {
                            text: '您再确认一下，是城东3号楼5单元201对吗？您老伴的症状是发烧和咳嗽？',
                            response: '对...对的...拜托你们快一点...',
                            emotionChange: { panic: -5, trust: 15 },
                            next: 'call_ended_good'
                        }
                    }
                },
                call_ended_good: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '成功获取信息并提供帮助',
                        effects: { morale: 10, trust: 15, fatigue: 5 },
                        districtEffects: { east: 15 },
                        record: '张阿姨来电求助，成功获取地址并联系救援队。'
                    }
                },
                call_ended_neutral: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '获取部分信息，效果一般',
                        effects: { morale: 3, trust: 5, fatigue: 5 },
                        districtEffects: { east: 5 },
                        record: '张阿姨来电求助，因信号问题只获取部分信息。'
                    }
                },
                call_ended_bad: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '通话不愉快地结束',
                        effects: { morale: -10, trust: -15, fatigue: 10 },
                        districtEffects: { east: -10 },
                        record: '张阿姨来电求助，通话处理不当，对方愤怒挂断。'
                    }
                }
            }
        },
        {
            id: 'caller_02',
            name: '小李',
            avatar: '👦',
            district: 'west',
            baseMood: 70,
            personality: 'skeptical',
            background: '大学生，对官方信息持怀疑态度，喜欢传播未经证实的消息',
            dialogueTree: {
                start: {
                    text: '嘿，广播站吗？我想问个事，听说你们昨天说的安全区，其实已经被攻陷了？',
                    emotionChange: { panic: 5 },
                    branches: {
                        comfort: {
                            text: '你好，请问你是从哪里听到这个消息的？安全区目前一切正常，请不要轻信谣言。',
                            response: '（嗤笑）正常？我朋友亲眼看到有人从那边逃出来，说里面乱成一锅粥！',
                            emotionChange: { panic: 5, trust: -5 },
                            next: 'rumor_detail'
                        },
                        question: {
                            text: '请不要传播未经证实的消息。你是谁？你有什么证据？',
                            response: '哟，还挺官方啊。我是谁不重要，重要的是你们是不是在隐瞒真相？',
                            emotionChange: { panic: 10, trust: -15 },
                            next: 'rumor_detail'
                        }
                    }
                },
                rumor_detail: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '我们理解大家的担忧。你朋友具体看到了什么？什么时候的事？我们可以去核实。',
                            response: '（语气松动）就...就是昨天下午...他说看到安全区门口有很多人在吵架，还有人受伤...',
                            emotionChange: { panic: -5, trust: 10 },
                            next: 'verify_info'
                        },
                        question: {
                            text: '你朋友叫什么名字？他现在在哪里？让他直接跟我们说。',
                            response: '（警惕）干嘛？查户口啊？我就问你们，安全区到底安不安全？',
                            emotionChange: { panic: 5, trust: -10 },
                            next: 'verify_info'
                        },
                        broadcast: {
                            text: '各位听众，刚才有听众来电询问城西安全区的情况。在此我们正式声明，安全区目前秩序良好，请大家不要轻信谣言。',
                            response: '（愤怒）哈！你们果然在掩盖事实！等着吧，我会让大家知道真相的！',
                            emotionChange: { panic: 15, trust: -25, rumor: 10 },
                            next: 'broadcast_backfire'
                        }
                    }
                },
                verify_info: {
                    text: null,
                    interruption: {
                        type: 'panic',
                        text: '（突然电话那头传来嘈杂声）哎哎哎！你们干嘛！别抢我电话！——（搏斗声）',
                        emotionChange: { panic: 30 }
                    },
                    branches: {
                        comfort: {
                            text: '喂！发生什么事了？你还好吗？需要帮助吗？',
                            response: '（一个陌生的声音接过电话）抱歉啊接线员，我是他哥，这小子又在胡言乱语，打扰你们工作了。',
                            emotionChange: { panic: -10, trust: 5 },
                            next: 'family_intervention'
                        },
                        question: {
                            text: '你是谁？为什么抢他的电话？你们到底有什么企图？',
                            response: '（陌生声音）我都说了我是他哥！这小子整天疑神疑鬼的，给你们添麻烦了。（挂断）',
                            emotionChange: { panic: 10, trust: -10 },
                            next: 'call_ended_neutral'
                        },
                        hangup: {
                            text: null,
                            response: null,
                            emotionChange: { trust: -15 },
                            next: 'call_ended_bad'
                        }
                    }
                },
                family_intervention: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '没关系的。请问他说的安全区的事是真的吗？您了解实际情况吗？',
                            response: '嗨，哪有的事。安全区好得很，这小子就是闲的，整天看那些乱七八糟的小道消息。我代他向你们道歉。',
                            emotionChange: { panic: -15, trust: 20, rumor: -10 },
                            next: 'call_ended_good'
                        },
                        question: {
                            text: '您确定吗？如果真的有问题，我们需要及时告知所有听众。',
                            response: '当然确定！我昨天刚从那边回来，一切正常。你们别听这小子瞎说。',
                            emotionChange: { panic: -10, trust: 15, rumor: -5 },
                            next: 'call_ended_good'
                        },
                        private: {
                            text: '好的，感谢您的说明。我们可以私下聊聊吗？我们需要确认您弟弟提到的信息来源，防止更多人被误导。',
                            response: '好的好的...其实他就是加入了一个乱七八糟的聊天群，整天看那些阴谋论...',
                            emotionChange: { panic: -10, trust: 25, rumor: -15 },
                            next: 'call_ended_good'
                        }
                    }
                },
                broadcast_backfire: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '朋友，请冷静。我们只是在公布我们掌握的信息。如果你有确凿的证据，请提供给我们，我们会核实后公之于众。',
                            response: '（冷笑）证据？你们有的是办法销毁证据吧。算了，跟你们说也没用。（挂断）',
                            emotionChange: { panic: -5, trust: -10 },
                            next: 'call_ended_bad'
                        },
                        hangup: {
                            text: null,
                            response: null,
                            emotionChange: { trust: -20, rumor: 15 },
                            next: 'call_ended_bad'
                        }
                    }
                },
                call_ended_good: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '成功澄清谣言',
                        effects: { morale: 8, trust: 15, rumor: -15, fatigue: 5 },
                        districtEffects: { west: 12 },
                        record: '小李来电质疑安全区消息，经其哥哥澄清，确认是谣言。'
                    }
                },
                call_ended_neutral: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '信息不明确，无法核实',
                        effects: { morale: 0, trust: 0, rumor: 5, fatigue: 5 },
                        districtEffects: { west: 0 },
                        record: '小李来电质疑安全区消息，通话被打断，未能核实。'
                    }
                },
                call_ended_bad: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '谣言可能进一步扩散',
                        effects: { morale: -8, trust: -15, rumor: 20, fatigue: 10 },
                        districtEffects: { west: -15 },
                        record: '小李来电质疑安全区消息，处理不当，对方扬言要散播消息。'
                    }
                }
            }
        },
        {
            id: 'caller_03',
            name: '王大哥',
            avatar: '👨',
            district: 'south',
            baseMood: 30,
            personality: 'desperate',
            background: '建筑工人，在灾难中失去了妻子，独自带着女儿艰难度日',
            dialogueTree: {
                start: {
                    text: '（长时间的沉默）...喂...是广播站吗...',
                    emotionChange: { panic: 5 },
                    branches: {
                        comfort: {
                            text: '您好，我是广播站接线员。请问您需要什么帮助吗？',
                            response: '（深深叹气）我...我只是想找个人说说话...我女儿...她睡着了...',
                            emotionChange: { panic: -10, trust: 15 },
                            next: 'share_story'
                        },
                        question: {
                            text: '请问您有什么具体的需求吗？我们的线路很紧张。',
                            response: '（苦笑）需求...我需要的东西，你们给不了...算了，打扰了...',
                            emotionChange: { panic: 5, trust: -15 },
                            next: 'push_away'
                        }
                    }
                },
                share_story: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '您慢慢说，我在听。发生什么事了？',
                            response: '我老婆...她走了...就在上周...为了保护我们的女儿...（声音哽咽）',
                            emotionChange: { panic: -15, trust: 20 },
                            next: 'emotional_share'
                        },
                        question: {
                            text: '节哀顺变。请问您现在的物资还够用吗？有没有什么我们能帮上忙的？',
                            response: '物资...够又怎么样...不够又怎么样...她再也回不来了...',
                            emotionChange: { panic: 0, trust: 5 },
                            next: 'emotional_share'
                        }
                    }
                },
                push_away: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '等等！请不要挂断。不管您需要什么，或者只是想找人说说话，我都在这里陪着您。',
                            response: '（沉默很久）...谢谢...很久没有人愿意听我说话了...',
                            emotionChange: { panic: -10, trust: 20 },
                            next: 'emotional_share'
                        },
                        hangup: {
                            text: null,
                            response: null,
                            emotionChange: { trust: -20, morale: -10 },
                            next: 'call_ended_bad'
                        }
                    }
                },
                emotional_share: {
                    text: null,
                    interruption: {
                        type: 'panic',
                        text: '（背景传来小女孩的哭声）爸爸...爸爸你在哪...',
                        emotionChange: { panic: 15 }
                    },
                    branches: {
                        comfort: {
                            text: '您女儿醒了，快去看看她吧。她需要您。',
                            response: '（慌张）哎！爸爸在这！（捂住话筒）谢谢你...真的谢谢...我得去照顾她了...',
                            emotionChange: { panic: -10, trust: 25 },
                            next: 'daughter_crying'
                        },
                        broadcast: {
                            text: '各位听众，这里有一位刚失去妻子的父亲，独自带着年幼的女儿。让我们一起为他们祈福，也请大家多多关照身边的单亲家庭。',
                            response: '（惊讶又感动）你...你们在为我广播？...（哽咽）谢谢...谢谢大家...',
                            emotionChange: { panic: -20, trust: 30, morale: 10 },
                            next: 'broadcast_support'
                        },
                        private: {
                            text: '您先去照顾女儿吧。如果之后还想找人说话，随时打给我们。我们会为您保密。',
                            response: '（感激）好...好的...谢谢...（挂断前轻声）我会活下去的，为了我女儿。',
                            emotionChange: { panic: -15, trust: 30 },
                            next: 'call_ended_good'
                        }
                    }
                },
                daughter_crying: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '请记住，您不是一个人。如果有任何需要，随时联系我们。照顾好您和您的女儿。',
                            response: '嗯...我会的...（挂断前传来他轻声对女儿说）乖，爸爸在这...',
                            emotionChange: { panic: -10, trust: 20, morale: 10 },
                            next: 'call_ended_good'
                        },
                        question: {
                            text: '请问您住在城南哪个位置？我们可以组织志愿者给您送一些物资。',
                            response: '（迟疑）城南幸福里小区...2号楼...谢谢...',
                            emotionChange: { panic: -5, trust: 15 },
                            next: 'call_ended_good'
                        }
                    }
                },
                broadcast_support: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '您看，有很多人在关心您。为了您的女儿，请一定要坚强。',
                            response: '（带着哭腔的笑声）我会的...谢谢你们...真的谢谢...（挂断）',
                            emotionChange: { panic: -15, trust: 35, morale: 15 },
                            next: 'call_ended_good'
                        }
                    }
                },
                call_ended_good: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '成功安抚来电者，给予情感支持',
                        effects: { morale: 15, trust: 25, fatigue: 8 },
                        districtEffects: { south: 20 },
                        record: '王大哥来电倾诉丧妻之痛，成功安抚并给予希望。'
                    }
                },
                call_ended_neutral: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '来电者情绪有所缓解',
                        effects: { morale: 5, trust: 10, fatigue: 5 },
                        districtEffects: { south: 5 },
                        record: '王大哥来电倾诉，给予一定安抚。'
                    }
                },
                call_ended_bad: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '来电者情绪更加低落',
                        effects: { morale: -15, trust: -20, fatigue: 5 },
                        districtEffects: { south: -15 },
                        record: '王大哥来电倾诉，处理不当，对方绝望挂断。'
                    }
                }
            }
        },
        {
            id: 'caller_04',
            name: '刘奶奶',
            avatar: '👵',
            district: 'north',
            baseMood: 60,
            personality: 'confused',
            background: '患有轻微老年痴呆，经常忘记事情，独自居住',
            dialogueTree: {
                start: {
                    text: '喂？是我儿子吗？你什么时候回家吃饭啊？',
                    emotionChange: { panic: 0 },
                    branches: {
                        comfort: {
                            text: '奶奶您好，我不是您儿子，我是广播站的接线员。您是不是打错电话了？',
                            response: '广播站？哦...哦对...我想起来了...我儿子说让我有事就打这个电话...他是谁来着？',
                            emotionChange: { panic: 5, trust: 10 },
                            next: 'memory_lapse'
                        },
                        question: {
                            text: '请问您儿子叫什么名字？您现在在哪里？我们可以帮您联系他。',
                            response: '我儿子...他叫...（停顿很久）哎呀我忘了...我在哪？我在家里啊...',
                            emotionChange: { panic: 15, trust: -5 },
                            next: 'memory_lapse'
                        }
                    }
                },
                memory_lapse: {
                    text: null,
                    interruption: {
                        type: 'signal',
                        text: '（电话传来沙沙声）滋...滋...',
                        emotionChange: { panic: 10 }
                    },
                    branches: {
                        comfort: {
                            text: '奶奶，您别着急，慢慢想。您看看您家里有什么照片或者证件吗？上面应该有您的名字。',
                            response: '照片...有啊...（翻找的声音）这是...我孙子...他叫浩浩...哦对了我姓刘...',
                            emotionChange: { panic: -10, trust: 15 },
                            next: 'finding_clues'
                        },
                        question: {
                            text: '奶奶，您能告诉我您家的地址吗？或者您邻居的名字也行。',
                            response: '地址...（停顿）就在那个...那个超市旁边...叫什么来着...哎呀我这脑子...',
                            emotionChange: { panic: 10, trust: 0 },
                            next: 'finding_clues'
                        }
                    }
                },
                finding_clues: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '没关系的刘奶奶，您慢慢想。您说您家在超市旁边，那个超市叫什么名字您还记得吗？',
                            response: '超市...叫...叫福满多？不对...是...（突然兴奋）哦！是家佳超市！对，家佳超市北边的小区！',
                            emotionChange: { panic: -10, trust: 20 },
                            next: 'location_found'
                        },
                        question: {
                            text: '刘奶奶，您家里有电话本吗？上面应该有您儿子的电话。',
                            response: '电话本...好像在抽屉里...（翻找）找到了...我儿子电话是...嗯...138...后面的我看不清了...',
                            emotionChange: { panic: 0, trust: 10 },
                            next: 'location_found'
                        },
                        broadcast: {
                            text: '各位听众，这里有一位刘奶奶住在家佳超市附近，她的儿子应该叫浩浩的父亲。如果有人认识刘奶奶或者她的家人，请联系我们。',
                            response: '（听到广播）哎呀，你们在说我吗？浩浩是我孙子...我儿子...他叫...叫刘建国...对，刘建国！',
                            emotionChange: { panic: -5, trust: 15 },
                            next: 'broadcast_help'
                        }
                    }
                },
                location_found: {
                    text: null,
                    interruption: {
                        type: 'other_voice',
                        text: '（背景传来敲门声）有人吗？刘奶奶，您在家吗？',
                        emotionChange: { panic: 15 }
                    },
                    branches: {
                        comfort: {
                            text: '刘奶奶，有人敲门，您先去看看是谁好吗？如果是陌生人不要开门，先问清楚。',
                            response: '（对着门口喊）谁啊？——哦！是小李啊！你怎么来了？——（回到电话）是社区的小李，谢谢你啊小姑娘。',
                            emotionChange: { panic: -15, trust: 25 },
                            next: 'neighbor_found'
                        },
                        question: {
                            text: '刘奶奶，先别开门！问问对方叫什么，来干什么。',
                            response: '哦...哦好...（对着门口）你是谁啊？——我是小李啊，社区的，给您送菜来了！——哦，是小李啊。',
                            emotionChange: { panic: -10, trust: 15 },
                            next: 'neighbor_found'
                        },
                        hangup: {
                            text: null,
                            response: '（对着门口）来了来了！（挂断电话）',
                            emotionChange: { trust: -10 },
                            next: 'call_ended_neutral'
                        }
                    }
                },
                neighbor_found: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '太好了刘奶奶，有人照顾您我们就放心了。如果之后有任何需要，随时打给我们。',
                            response: '好好好，谢谢你啊小姑娘...（小李接过电话）喂你好，我是社区志愿者，刘奶奶这边交给我就好，谢谢你们了。',
                            emotionChange: { panic: -15, trust: 30, morale: 10 },
                            next: 'call_ended_good'
                        },
                        question: {
                            text: '您好志愿者，请问刘奶奶的具体地址是哪里？我们可以登记一下，方便后续联系她的家人。',
                            response: '哦好的，她在城北家佳超市北边的阳光小区3号楼1单元302。她儿子叫刘建国，我有他的电话，我会联系他的。',
                            emotionChange: { panic: -10, trust: 25 },
                            next: 'call_ended_good'
                        }
                    }
                },
                broadcast_help: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '太好了刘奶奶，您儿子的名字我们记下了。我们会继续广播帮您找他的。',
                            response: '（开心）谢谢你！你真是个好人...（突然听到什么）哎？我儿子回来了！建国！',
                            emotionChange: { panic: -20, trust: 35, morale: 15 },
                            next: 'family_found'
                        }
                    }
                },
                family_found: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '太好了刘奶奶，您儿子回来了。请把电话给他，我们确认一下。',
                            response: '（一个中年男人的声音）喂你好，我是刘建国，谢谢你们照顾我妈。我这几天在外面找物资，让她一个人在家我很担心。',
                            emotionChange: { panic: -20, trust: 30, morale: 20 },
                            next: 'call_ended_good'
                        }
                    }
                },
                call_ended_good: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '成功帮助老人联系到家人/志愿者',
                        effects: { morale: 15, trust: 20, fatigue: 8 },
                        districtEffects: { north: 18 },
                        record: '刘奶奶来电（疑似老年痴呆），成功帮助她联系到家人和社区志愿者。'
                    }
                },
                call_ended_neutral: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '获取部分信息，老人安全',
                        effects: { morale: 5, trust: 10, fatigue: 5 },
                        districtEffects: { north: 8 },
                        record: '刘奶奶来电，通话中断，但确认老人暂时安全。'
                    }
                },
                call_ended_bad: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '未能有效帮助老人',
                        effects: { morale: -5, trust: -10, fatigue: 5 },
                        districtEffects: { north: -5 },
                        record: '刘奶奶来电，未能有效帮助，老人匆忙挂断。'
                    }
                }
            }
        },
        {
            id: 'caller_05',
            name: '匿名者',
            avatar: '🎭',
            district: 'center',
            baseMood: 40,
            personality: 'secretive',
            background: '身份不明，似乎知道一些内幕消息，说话小心谨慎',
            dialogueTree: {
                start: {
                    text: '（声音经过处理）...我有重要信息要告诉你们...但你们必须保证不泄露我的身份...',
                    emotionChange: { panic: 10 },
                    branches: {
                        comfort: {
                            text: '您好，请放心，我们会保护您的隐私。是什么样的信息？',
                            response: '（压低声音）关于昨天的爆炸...不是意外...是有人故意为之...',
                            emotionChange: { panic: 5, trust: 10 },
                            next: 'whistleblower'
                        },
                        question: {
                            text: '你是谁？你有什么证据？为什么不公开身份？',
                            response: '（警惕）我就知道你们会问这些...算了，当我没打过这个电话。',
                            emotionChange: { panic: 15, trust: -20 },
                            next: 'hesitant'
                        }
                    }
                },
                whistleblower: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '请您详细说一下，是谁做的？为什么？',
                            response: '（叹气）是...（突然电话里传来巨大的杂音）滋——！',
                            emotionChange: { panic: 20, trust: 10 },
                            next: 'interrupted'
                        },
                        question: {
                            text: '您说的爆炸是指工业区的那个？请提供具体的时间和证据。',
                            response: '就是工业区那个，上周三晚上。证据我有，但我不能给你...（杂音变大）',
                            emotionChange: { panic: 15, trust: 0 },
                            next: 'interrupted'
                        },
                        private: {
                            text: '我们转入私聊吧，这样更安全。请放心，私聊内容不会被公开。',
                            response: '（松了口气）好...私聊...（声音变得清晰）上周三晚上，我亲眼看到有辆车开进工业区，然后就爆炸了...',
                            emotionChange: { panic: -10, trust: 25 },
                            next: 'private_info'
                        },
                        broadcast: {
                            text: '各位听众，我们刚刚接到一位匿名人士的电话，声称上周三的工业区爆炸不是意外。我们正在核实这个消息，请大家保持冷静。',
                            response: '（愤怒）你疯了吗！我说了不要公开！（电话挂断）',
                            emotionChange: { panic: 30, trust: -40, rumor: 20 },
                            next: 'call_ended_bad'
                        }
                    }
                },
                hesitant: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '等等！请不要挂断。我们不是在质疑您，只是需要确认信息的真实性。您的安全是第一位的。',
                            response: '（沉默很久）...你们真的不会泄露我的身份？',
                            emotionChange: { panic: -10, trust: 15 },
                            next: 'whistleblower'
                        },
                        hangup: {
                            text: null,
                            response: null,
                            emotionChange: { trust: -25 },
                            next: 'call_ended_bad'
                        }
                    }
                },
                interrupted: {
                    text: null,
                    interruption: {
                        type: 'signal',
                        text: '（电话杂音极大）滋——！我被跟踪了！滋——他们来了！滋——',
                        emotionChange: { panic: 40 }
                    },
                    branches: {
                        comfort: {
                            text: '先生！请冷静！告诉我们您现在在哪里！我们可以帮您！',
                            response: '（断断续续）中心区...旧银行...滋——他们来了...（电话突然挂断）',
                            emotionChange: { panic: 0, trust: 10, rumor: 10 },
                            next: 'call_ended_neutral'
                        },
                        question: {
                            text: '谁在跟踪您？您说的"他们"是谁？',
                            response: '（混乱的声音）来不及了...滋——（电话挂断）',
                            emotionChange: { trust: -5, rumor: 15 },
                            next: 'call_ended_neutral'
                        },
                        hangup: {
                            text: null,
                            response: null,
                            emotionChange: { trust: -30, rumor: 25 },
                            next: 'call_ended_bad'
                        }
                    }
                },
                private_info: {
                    text: null,
                    branches: {
                        comfort: {
                            text: '好的，我在听。请继续说，您看到了什么？',
                            response: '那辆车...我认得...是市政的车...半夜三更开进工业区...然后就爆炸了...（停顿）我觉得...是有人在销毁什么证据...',
                            emotionChange: { panic: -5, trust: 30, rumor: 5 },
                            next: 'critical_info'
                        },
                        question: {
                            text: '您确定是市政的车吗？您看到车牌号了吗？车里有几个人？',
                            response: '车牌号我没看清...但车身上有市政的标志...车里好像有两个人...都穿着黑色的衣服...',
                            emotionChange: { panic: 5, trust: 20, rumor: 10 },
                            next: 'critical_info'
                        }
                    }
                },
                critical_info: {
                    text: null,
                    interruption: {
                        type: 'panic',
                        text: '（突然急促地）不好！有人在敲我的门！我得挂了！——记住！不要相信市政的人！（电话挂断）',
                        emotionChange: { panic: 25 }
                    },
                    branches: {
                        comfort: {
                            text: null,
                            response: null,
                            emotionChange: { trust: 5, rumor: 15 },
                            next: 'call_ended_good'
                        }
                    }
                },
                call_ended_good: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '获取重要信息，举报人安全撤离',
                        effects: { morale: 5, trust: 20, rumor: 15, fatigue: 10 },
                        districtEffects: { center: 10 },
                        record: '匿名人士来电爆料工业区爆炸内情，获取重要线索后对方安全撤离。'
                    }
                },
                call_ended_neutral: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '获取部分信息，来电者失踪',
                        effects: { morale: -5, trust: 5, rumor: 20, fatigue: 8 },
                        districtEffects: { center: -5 },
                        record: '匿名人士来电爆料，通话中断，对方下落不明。'
                    }
                },
                call_ended_bad: {
                    text: null,
                    isEnd: true,
                    result: {
                        summary: '举报人愤怒挂断，信息扩散',
                        effects: { morale: -15, trust: -25, rumor: 35, fatigue: 10 },
                        districtEffects: { center: -20 },
                        record: '匿名人士来电爆料，因被公开身份愤怒挂断，谣言扩散。'
                    }
                }
            }
        }
    ],

    interruptionTypes: {
        panic: {
            name: '来电者恐慌',
            icon: '😰',
            messages: [
                '来电者情绪突然失控！',
                '来电者开始哭泣！',
                '来电者声音发抖，说不出话！',
                '来电者呼吸急促，似乎要晕倒！'
            ]
        },
        signal: {
            name: '信号干扰',
            icon: '📡',
            messages: [
                '信号被干扰！杂音很大！',
                '信号微弱，听不清楚！',
                '无线电波出现异常波动！',
                '信号时断时续！'
            ]
        },
        other_voice: {
            name: '旁人插话',
            icon: '👥',
            messages: [
                '电话那头传来另一个人的声音！',
                '背景有人在争吵！',
                '似乎有人在抢电话！',
                '旁边有人在对来电者说话！'
            ]
        }
    }
};
