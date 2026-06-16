import Mock from 'mockjs';

Mock.mock(RegExp('/api/articles.*'), 'get', (options: any) => {
    const url = new URL(options.url, 'http://localhost');
    const page = parseInt(url.searchParams.get('page') || '1');
    const pageSize = parseInt(url.searchParams.get('pageSize') || '10');

    const allArticles = Mock.mock({
        'articles|25': [{
            'id|+1': 1,
            title: '@ctitle(10, 20)',
            'publishTime|1577836800000-1696118400000': 1,
            author: '@cname',
            'views|50-300': 1,
            content: '@cparagraph(3, 10)',
            'type|1': ['img_article', 'normal'],
            imageUrl: function () {
                const self = this as any;
                if (self.type === 'img_article') {
                    return Mock.Random.image(
                        '800x400',
                        Mock.Random.color(),
                        '#a7e1e3ff',
                        'png',
                        self.title.substring(0, 5)
                    );
                }
                return null;
            }
        }]
    }).articles;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedArticles = allArticles.slice(start, end);
    return {
        code: 200,
        message: 'success',
        total: allArticles.length,
        data: paginatedArticles,
        currentPage: page,
        pageSize: pageSize
    };
});

Mock.mock(RegExp('/api/myinfo.*'), 'get', () => {
    return Mock.mock({
        code: 1,
        msg: 'success',
        data: {
            avatar: "https://s1.aigei.com/src/img/png/63/63dfcff371ac440f986d9103be8983a4.png?e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:jcHOXHKtHqOIOldah3XWuo2z2RM=",
            username: '@cname',
            siteState: [
                {
                    'id|+1': 1,
                    'name': '文章',
                    'total': '@integer(50, 200)',
                },
                {
                    'id|+1': 2,
                    'name': '标签',
                    'total': '@integer(10, 50)',
                },
                {
                    'id|+1': 3,
                    'name': '分类',
                    'total': '@integer(5, 30)',
                }
            ]
        }
    });
});

Mock.mock(RegExp('/api/about.*'), 'get', () => {
    return Mock.mock({
        code: 1,
        msg: 'success',
        data: {
            teamInfo: {
                title: '关于我们',
                intro: {
                    title: '团队故事',
                    content: [
                        '我们是凌寒科技团队，由一群热爱技术、充满热情的家伙组成。',
                        '凌寒科技是一个充满活力的团队，汇聚了来自不同背景的技术爱好者，成员年龄位于初高中。',
                        '我们致力于探索神秘的技术的前沿，在这里每个人都能找到属于自己要走的路，共同成长。',
                        '我们将利用这个网站发布文章分享心得与技术，用代码连接世界，实现梦想。'
                    ]
                },
                teamMembers: [
                    {
                        name: '梦蝶',
                        url: 'moon.ayosiq.top',
                        avatar: 'https://q1.qlogo.cn/g?b=qq&nk=3257053519&s=640',
                        skills: ['一点前端', 'UniApp', 'Python', '快忘完的C++'],
                        intro: '哈喽哈喽啊，我是梦蝶，一名来自江西的高中生，热爱coding，目前专注于前转后端，我希望能结识到更多志同道合的好友'
                    },
                    {
                        id: 2,
                        name: 'soar',
                        url: 'soarsy.ayosiq.top',
                        avatar: 'https://q1.qlogo.cn/g?b=qq&nk=1546513386&s=640',
                        skills: ['Python', 'Java', '前端'],
                        intro: '一名热爱计算机的高中生，励志成为学为一名Java全栈开发工程师，喜欢Python，Java，三分钟热度第一人🤓'
                    },
                    {
                        id: 3,
                        name: '渡',
                        url: '暂无',
                        avatar: 'https://q1.qlogo.cn/g?b=qq&nk=3451049115&s=640',
                        skills: ['Python', 'Flask'],
                        intro: '初中生，能够使用py进行后端开发......学golang中.....'
                    },
                    {
                        id: 4,
                        name: '砂糖萌可',
                        url: 'yaoyaomenke.rth1.xyz',
                        avatar: 'https://q1.qlogo.cn/g?b=qq&nk=1034329144&s=640',
                        skills: ['Python', 'x86_64汇编/UEFI', 'Java', 'C++'],
                        intro: '暂无'
                    },
                    {
                        id: 5,
                        name: '闹闹萌可',
                        url: '暂无',
                        avatar: 'https://q1.qlogo.cn/g?b=qq&nk=2082454581&s=640',
                        skills: ['Python', 'x86_64汇编/UEFI', 'Java', 'C++'],
                        intro: '大家好，我是闹闹萌可，是甜甜萌可的朋友，熟练掌握汇编,c++,java,热衷于和甜甜萌可一起开发操作系统,热爱钻研每个api的底层实现,在甜甜萌可的个人网站上有我的更多信息'
                    },
                    {
                        id: 6,
                        name: 'Resornesy',
                        url: 'omem.cn',
                        avatar: 'https://q1.qlogo.cn/g?b=qq&nk=3978688642&s=640',
                        skills: ['Python', '前端', 'iapp', 'lua'],
                        intro: '一名热爱计算机的初中生，早年间学过很长一段时间c语言，当时想把技术方向调整成安卓底层开发，但是最后还是放弃了。基本上什么语言都学过，但是基本都是三分钟热度，最终能让我持续学下去的只有Python,lua和前端，项目也做过不少，但是却少有完成品。目前最希望的是能找到一起开发项目的人'
                    },
                    {
                        id: 7,
                        name: '雨竹upon',
                        url: 'siquan.42web.io',
                        avatar: 'https://q1.qlogo.cn/g?b=qq&nk=2167967783&s=640',
                        skills: ['擅长前端', 'UI设计', 'Nodejs', 'PHP', 'Python', 'Java', 'C++'],
                        intro: '一个来自江西的一个小县城的热爱前端的高中生！我叫雨竹upon，你也可以叫我小雨竹（更可爱）。海内存知己，天涯若比邻。慢慢来，别着急。B站ID同名，我很可爱，请给我三连'
                    },
                    {
                        id: 8,
                        name: 'Cia祈语llo～(∠・ω[ )',
                        url: 'github.com/atqiyu',
                        avatar: 'https://q1.qlogo.cn/g?b=qq&nk=1317436857&s=640',
                        skills: ['全栈', '自动化', 'vue', 'Python', 'autojs', 'web逆向', '算法数据结构', 'C++'],
                        intro: '白天是平平无奇的高中生，夜晚化身代码武士，与“404 恶魔”、“内存泄漏巨怪”搏斗至凌晨三点。  擅长用 `Ctrl+C / Ctrl+V` 召唤神龙，以 `printf("Hello World!");` 为咒语开光。  名言：程序能跑就行……等等，为什么我的电脑在冒烟？（正在逃课去 GitHub 提交 pull request 的路上）'
                    },
                    {
                        id: 9,
                        name: 'C',
                        url: '暂无',
                        avatar: 'https://q1.qlogo.cn/g?b=qq&nk=3045840853&s=640',
                        skills: ['C++'],
                        intro: '一个热爱计算机、数码的初中生，从小学开始学习c++，中间曾中断过一段时间，希望能做出一些实用的工具 了解过很多语言，但最终学习的还是只有c++，偶尔喜欢弄点没用的网页自娱自乐，目前希望找到有同样爱好的人交流学习'
                    }
                ],
                quote: {
                    text: '希望以后的我们会在看到这段话的时候能回想起刚起步的时候',
                    author: '凌寒科技'
                }
            }
        }
    })
})

Mock.mock(RegExp('/api/index/banners.*'), 'get', () => {
    return Mock.mock({
        code: 1,
        msg: 'success',
        data: {
            bannerlist: [
                {
                    id: 1,
                    image: 'https://www.toopic.cn/public/uploads/small/1767753076293176775307695.png',
                    title: '二次元世界',
                    content: '探索无限可能的二次元世界，发现属于你的精彩'
                },
                {
                    id: 2,
                    image: 'https://www.toopic.cn/public/uploads/small/1763449497559176344949742.jpg',
                    title: '蜡笔小新',
                    content: '仰望天空，感受大自然的宁静与美好'
                },
                {
                    id: 3,
                    image: 'https://www.toopic.cn/public/uploads/small/177019526123177019526146.jpg',
                    title: '抽象图片',
                    content: '上班，不要上班，，！'
                }
            ]
        }
    })
})

Mock.mock(RegExp('/api/topnav.*'), 'get', () => {
    return Mock.mock({
        code: 1,
        msg: 'success',
        data: {
            navList: [
                {
                    id: 1,
                    fwIcon: 'fa-regular fa-house',
                    link: '/',
                    topNavName: '首页'
                },
                {
                    id: 2,
                    fwIcon: 'fa-regular fa-file-lines',
                    link: '/article',
                    topNavName: '文章'
                },
                {
                    id: 3,
                    fwIcon: 'fa-regular fa-comment',
                    link: '/muttering',
                    topNavName: '碎碎念'
                },
                {
                    id: 4,
                    fwIcon: 'fa-regular fa-circle-question',
                    link: '/about',
                    topNavName: '关于'
                },
                {
                    id: 5,
                    fwIcon: 'fa-regular fa-comments',
                    link: '/messageboard',
                    topNavName: '留言板'
                },
                {
                    id: 6,
                    fwIcon: 'fa-solid fa-magnifying-glass'
                },
            ]
        }
    })
})

Mock.mock(RegExp('/api/login.*'), 'post', (options: any) => {
    const { username, password } = JSON.parse(options.body);

    if (username === 'admin' && password === 'admin123') {
        return Mock.mock({
            code: 1,
            msg: '登录成功',
            data: 'mock-token-' + Mock.Random.string(64)
        });
    } else {
        return {
            code: 0,
            msg: '用户名或密码错误',
            data: null
        };
    }
});

Mock.mock(RegExp('/api/muttering.*'), 'get', (options: any) => {
    const url = new URL(options.url, 'http://localhost');
    const page = parseInt(url.searchParams.get('page') || '1');
    const pageSize = parseInt(url.searchParams.get('pageSize') || '10');

    const allMutterings = Mock.mock({
        'mutterings|15': [{
            'id|+1': 1,
            title: '@ctitle(5, 15)',
            'publishTime|1577836800000-1696118400000': 1,
            author: '@cname',
            'views|10-100': 1,
            content: '@cparagraph(1, 3)',
        }]
    }).mutterings;

    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedMutterings = allMutterings.slice(start, end);

    return {
        code: 200,
        message: 'success',
        total: allMutterings.length,
        data: paginatedMutterings,
        currentPage: page,
        pageSize: pageSize
    };
});

Mock.mock(RegExp('/api/allcontent.*'), 'get', (options: any) => {
    const url = new URL(options.url, 'http://localhost');
    const page = parseInt(url.searchParams.get('page') || '1');
    const pageSize = parseInt(url.searchParams.get('pageSize') || '10');

const articlesData = Mock.mock({
    'articles|25': [{
        'id|+1': 1,
        title: '@ctitle(10, 20)',
        'publishTime|1577836800000-1696118400000': 1,
        author: '@cname',
        'views|50-300': 1,
        content: '@cparagraph(3, 10)',
        'type|1': ['img_article', 'normal'],
        imageUrl: function () {
            const self = this as any;
            return self.type === 'img_article' 
                ? Mock.Random.image(
                    '800x400',
                    Mock.Random.color(),
                    '#a7e1e3ff',
                    'png',
                    self.title.substring(0, 5)
                )
                : null;
        }
    }]
}).articles;

    const mutteringsData = Mock.mock({
        'mutterings|15': [{
            'id|+1': 100,
            title: '@ctitle(5, 15)',
            'publishTime|1577836800000-1696118400000': 1,
            author: '@cname',
            'views|10-100': 1,
            content: '@cparagraph(1, 3)',
        }]
    }).mutterings;

    const articlesWithTypes = articlesData.map((article: any) => ({
        ...article,
    }));
    const mutteringsWithTypes = mutteringsData.map((muttering: any) => ({
        ...muttering,
        type: 'muttering'
    }));

    const allContent = [...articlesWithTypes, ...mutteringsWithTypes].sort((a, b) =>
        b.publishTime - a.publishTime
    );

    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedContent = allContent.slice(start, end);

    return {
        code: 200,
        message: 'success',
        total: allContent.length,
        data: paginatedContent,
        currentPage: page,
        pageSize: pageSize
    };
});

Mock.mock(RegExp('/api/archive'), 'get', () => {
    const articles = Mock.mock({
        'articles|20': [{
            'id|+1': 1,
            title: '@ctitle(10, 20)',
            'publishTime|1577836800000-1696118400000': 1,
        }]
    }).articles;

    articles.sort((a: any, b: any) => b.publishTime - a.publishTime);
    const timelineData: any[] = [];
    let currentYear = '';
    let currentMonth = '';

    articles.forEach((article: any) => {
        const date = new Date(article.publishTime);
        const year = date.getFullYear().toString();
        const month = (date.getMonth() + 1) + '月';
        const day = (date.getMonth() + 1).toString().padStart(2, '0') + '-' + date.getDate().toString().padStart(2, '0');

        if (currentYear !== year) {
            currentYear = year;
            timelineData.push({
                type: 'year',
                text: year
            });
        }

        if (currentMonth !== year + month) {
            currentMonth = year + month;
            timelineData.push({
                type: 'month',
                text: month
            });
        }
        timelineData.push({
            type: 'day',
            date: day,
            title: article.title
        });
    });

    return {
        code: 200,
        message: 'success',
        data: timelineData
    };
});

interface Comment {
    id: number;
    avatar: string;
    username: string;
    content: string;
    time: string;
    isPinned: boolean;
    replies: Reply[];
}

interface Reply {
    id: number;
    avatar: string;
    username: string;
    content: string;
    time: string;
    replyTo: string;
    os?: string;
    browser?: string;
}

const mockComments: Comment[] = Mock.mock({
    'comments|15': [{
        'id|+1': 1,
        avatar: '@image(60x60, @color, #FFF, png, @first)',
        username: '@cname',
        content: '@cparagraph(1, 3)',
        time: '@datetime',
        isPinned: false,
        'replies|0-3': [{
            'id|+1': 100,
            avatar: '@image(30x30, @color, #FFF, png, @first)',
            username: '@cname',
            content: '@cparagraph(1, 2)',
            time: '@datetime',
            replyTo: '@cname',
            os: function () {
                const osList = ['Windows', 'MacOS', 'Linux', 'android', 'IOS'];
                return osList[Math.floor(Math.random() * osList.length)];
            },
            browser: function () {
                const browserList = ['Chrome', 'Firefox', 'Safari', 'Edge', 'IE'];
                return browserList[Math.floor(Math.random() * browserList.length)];
            },
        }]
    }]
}).comments;

mockComments.sort((a: any, b: any) => {
    const timeA = new Date(a.time).getTime();
    const timeB = new Date(b.time).getTime();
    return timeB - timeA;
});

// 评论列表
Mock.mock(RegExp('/api/comments.*'), 'get', () => {
    return {
        code: 1,
        msg: 'success',
        data: mockComments
    };
});

// 新评论
Mock.mock(RegExp('/api/comments.*'), 'post', (options: any) => {
    let body;
    try {
        body = options.body && typeof options.body === 'string' && options.body.trim() ? JSON.parse(options.body) : {};
    } catch (e) {
        body = {};
    }
    const newComment = {
        id: Date.now(),
        avatar: body.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${body.username}`,
        username: body.username,
        content: body.content,
        time: new Date().toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        }),
        isPinned: false,
        replies: []
    };

    mockComments.unshift(newComment);

    return {
        code: 1,
        msg: 'success',
        data: newComment
    };
});

// 回复
Mock.mock(RegExp('/api/comments/.*/reply'), 'post', (options: any) => {
    const urlParts = options.url.split('/');
    const commentId = parseInt(urlParts[urlParts.length - 2]);
    
    let body;
    try {
        body = JSON.parse(options.body);
    } catch (e) {
        body = {};
    }
    const targetComment = mockComments.find((c: Comment) => c.id === commentId);
    if (!targetComment) {
        return {
            code: 0,
            msg: 'error'
        };
    }
    const newReply = {
        id: Date.now(),
        avatar: body.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${body.username}`,
        username: body.username,
        content: body.content,
        time: new Date().toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        }),
        replyTo: body.replyTo
    };
    if (!targetComment.replies) {
        targetComment.replies = [];
    }
    targetComment.replies.push(newReply);
    
    return {
        code: 1,
        msg: 'success',
        data: newReply
    };
});

// 置顶
let originalCommentOrder: number[] = []; // ps:这个数组是用来存放评论的原始顺序
Mock.mock(RegExp('/api/comments/.*/pin'), 'post', (options: any) => {
    const urlParts = options.url.split('/');
    const commentId = parseInt(urlParts[urlParts.length - 2]);
    const commentIndex = mockComments.findIndex((c: any) => c.id === commentId);
    if (commentIndex === -1) {
        return {
            code: 0,
            msg: 'error'
        };
    }
    if (originalCommentOrder.length === 0) {
        originalCommentOrder = mockComments.map((c: any) => c.id);
    }
    mockComments[commentIndex].isPinned = !mockComments[commentIndex].isPinned;
    mockComments.sort((a: any, b: any) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        const indexA = originalCommentOrder.indexOf(a.id);
        const indexB = originalCommentOrder.indexOf(b.id);
        return indexA - indexB;
    });
    return {
        code: 1,
        msg: 'success',
        data: mockComments
    };
});
