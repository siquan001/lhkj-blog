<template>
    <div class="comment-board">
        <div class="board-header">
            <h2>留言板</h2>
        </div>
        <div class="comments-container">
            <div v-for="(comment, index) in comments" :key="comment.id" class="comment-item">
                <div class="comment-header">
                    <div class="user-info">
                        <div class="avatar">
                            <img v-if="comment.avatar" :src="comment.avatar" :alt="comment.username">
                        </div>
                        <div class="username">{{ comment.username }}</div>
                    </div>

                    <div class="system-info">
                        <span class="os">
                            <font-awesome-icon :icon="getOsIcon(comment.os)" class="os-icon" />
                            {{ comment.os }}
                        </span>
                        <span class="browser">
                            <font-awesome-icon :icon="getBrowserIcon(comment.browser)" class="browser-icon" />
                            {{ comment.browser }}
                        </span>
                    </div>
                </div>

                <div class="comment-content markdown-body" v-html="renderMarkdown(comment.content)">
                </div>

                <div class="comment-footer">
                    <div class="comment-time">{{ comment.time }}</div>
                    <div class="comment-actions">
                        <button class="action-btn pin-btn" @click="togglePin(comment.id)"
                            :class="{ 'pinned': comment.isPinned }">
                            {{ comment.isPinned ? '取消置顶' : '置顶' }}
                        </button>
                        <button class="action-btn reply-btn" @click="startReply(comment)">
                            回复
                        </button>
                    </div>
                </div>
                <div v-if="comment.replies && comment.replies.length" class="replies-container">
                    <div v-for="reply in comment.replies" :key="reply.id" class="reply-item">
                        <div class="reply-box">
                            <div class="reply-header">
                                <div class="user-info">
                                    <div class="avatar">
                                        <img v-if="reply.avatar" :src="reply.avatar" :alt="reply.username">
                                    </div>
                                    <div class="username">{{ reply.username }}</div>
                                </div>
                                <div class="system-info">
                                    <span class="os">
                                        <font-awesome-icon :icon="getOsIcon(reply.os)" class="os-icon" />
                                        {{ reply.os }}
                                    </span>
                                    <span class="browser">
                                        <font-awesome-icon :icon="getBrowserIcon(reply.browser)" class="browser-icon" />
                                        {{ reply.browser }}
                                    </span>
                                </div>
                            </div>
                            <div class="reply-content markdown-body" v-html="renderMarkdown(reply.content)">
                            </div>
                            <div class="reply-footer">
                                <div class="reply-time">{{ reply.time }}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-if="activeReplyId === comment.id" class="reply-form">
                    <div class="form-group">
                        <textarea v-model="replyComment.content" placeholder="评论内容" class="comment-input"></textarea>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <input type="text" v-model="replyComment.username" placeholder="昵称" class="input-field">
                        </div>

                        <div class="form-group">
                            <input type="email" v-model="replyComment.email" placeholder="邮箱" class="input-field"
                                @blur="fetchQQAvatar(replyComment.email, replyComment.username, 'reply')">
                        </div>
                    </div>

                    <div class="form-footer">
                        <span class="markdown-tip">评论区已支持Markdown语法</span>
                        <button class="submit-btn" @click="submitReply(comment.id)">
                            发送回复
                        </button>
                        <button class="cancel-reply-btn" @click="cancelReply">
                            取消
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="comment-form">
            <div class="form-header">
                <font-awesome-icon icon="fa-regular fa-comment-dots" class="comment-icon" />
                <h3>发送评论</h3>
            </div>

            <div class="form-group">
                <textarea v-model="newComment.content" placeholder="评论内容" class="comment-input"></textarea>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <input type="text" v-model="newComment.username" placeholder="昵称" class="input-field">
                </div>

                <div class="form-group">
                    <input type="email" v-model="newComment.email" placeholder="邮箱(自动获取头像)" class="input-field"
                        @blur="fetchQQAvatar(newComment.email, newComment.username, 'new')">
                </div>
            </div>

            <div class="form-footer">
                <span class="markdown-tip">评论区支持部分Markdown语法</span>
                <button class="submit-btn" @click="submitComment">
                    发送
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { ref, reactive, onMounted, inject } from 'vue';
import { marked } from "marked";
import katex from "katex";
import hljs from "highlight.js";
import 'highlight.js/styles/atom-one-dark.css';
import 'github-markdown-css/github-markdown.css';
declare global {
  interface Window {
    copyCode: (button: HTMLElement) => void;
  }
}
const renderer = new marked.Renderer();
renderer.code = function (code) {
    const lang = code.lang || "text";
    const validLang = hljs.getLanguage(lang) ? lang : "text";
    let highlighted;
    try {
        highlighted = hljs.highlight(code.text, { language: validLang }).value;
    } catch (__) {
        highlighted = code.text;
    }
    const lines = highlighted.split(/\n/);

    if (lines.length === 0 || (lines.length === 1 && lines[0].trim() === '')) {
        return [
            '<div class="code-container">',
            '<div class="code-header">',
            '<span class="code-lang">' + validLang + '</span>',
            '<button class="copy-btn" onclick="copyCode(this)">复制</button>',
            '</div>',
            '<pre class="hljs code-block">',
            '<code>',
            '<ol><li><span class="line-num" data-line="1"></span>' + code.text + '</li></ol>',
            '</code>',
            '</pre>',
            '</div>'
        ].join('');
    }
    let html = lines.map((item, index) => {
        const content = item.trim() === '' ? '&nbsp;' : item;
        return '<li><span class="line-num" data-line="' + (index + 1) + '"></span>' + content + '</li>';
    }).join('');

    return [
        '<div class="code-container">',
        '<div class="code-header">',
        '<span class="code-lang">' + validLang + '</span>',
        '<button class="copy-btn" onclick="copyCode(this)">复制</button>',
        '</div>',
        '<pre class="hljs code-block">',
        '<code>',
        '<ol>' + html + '</ol>',
        '</code>',
        '</pre>',
        '</div>'
    ].join('');
};

window.copyCode = function (button: HTMLElement) {
  try {
    const codeBlock = button.closest('.code-container')?.querySelector('code');
    if (codeBlock) {
      const text = codeBlock.innerText;
      navigator.clipboard.writeText(text).then(() => {
        button.classList.add('copied');
        setTimeout(() => button.classList.remove('copied'), 2000);
      }).catch(err => {
        console.error('复制失败:', err);
      });
    }
  } catch (error) {
    console.error('复制代码时发生错误:', error);
  }
};

marked.setOptions({
    renderer: renderer,
    gfm: true,
    tables: true,
    breaks: true,
    pedantic: false,
    sanitize: false,
    smartLists: true,
} as any);

const renderMarkdown = (content: string) => {
    if (!content) return '';

    var formula = content
        .replace(/\$\$(.+?)\$\$/gs, (_, equation) => {
            try {
                return (
                    "<katex-formula-ml>" +
                    katex.renderToString(equation, {
                        throwOnError: false,
                    }) +
                    "</katex-formula-ml>"
                );
            } catch (e) {
                return `$$${equation}$$`;
            }
        })
        .replace(/\$(.+?)\$/g, (_, equation) => {
            try {
                return (
                    "<katex-formula>" +
                    katex.renderToString(equation, {
                        throwOnError: false,
                    }) +
                    "</katex-formula>"
                );
            } catch (e) {
                return `$${equation}$`;
            }
        });

    try {
        return marked(formula);
    } catch (e) {
        return content;
    }
};

interface Comment {
    id: number;
    avatar: string;
    username: string;
    content: string;
    os?: string;
    browser?: string;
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

interface NewComment {
    content: string;
    username: string;
    email: string;
    avatar?: string;
}

interface ReplyComment {
    content: string;
    username: string;
    email: string;
    avatar?: string;
}

const comments = ref<Comment[]>([]);
const http: any = inject('http');

const newComment = ref<NewComment>({
    content: '',
    username: 'linghan',
    email: '3257053519@qq.com',
    avatar: ''
});

const replyComment = ref<ReplyComment>({
    content: '',
    username: 'linghan',
    email: '3257053519@qq.com',
    avatar: ''
});

const activeReplyId = ref<number | null>(null);
const replyToUser = ref('');

const getOS = (): string => {
    const userAgent = navigator.userAgent;
    if (userAgent.includes('Windows')) return 'Windows';
    if (userAgent.includes('Mac')) return 'MacOS';
    if (userAgent.includes('Linux') && !userAgent.includes('Android')) return 'Linux';
    if (userAgent.includes('Android')) return 'Android';
    if (userAgent.includes('iPhone') || userAgent.includes('iPad')) return 'iOS';
    return 'Unknown';
};

const getBrowser = (): string => {
    const userAgent = navigator.userAgent;
    if (userAgent.includes('Chrome') && !userAgent.includes('Edge')) return 'Chrome';
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) return 'Safari';
    if (userAgent.includes('Edge')) return 'Edge';
    if (userAgent.includes('MSIE') || userAgent.includes('Trident')) return 'Internet Explorer';
    return 'Unknown';
};

const getOsIcon = (os: string | undefined) => {
    if (!os) return ['fas', 'desktop'];
    if (os.toLowerCase().includes('windows')) return ['fab', 'windows'];
    if (os.toLowerCase().includes('mac')) return ['fab', 'apple'];
    if (os.toLowerCase().includes('linux')) return ['fab', 'linux'];
    if (os.toLowerCase().includes('android')) return ['fab', 'android'];
    if (os.toLowerCase().includes('ios') || os.toLowerCase().includes('iphone') || os.toLowerCase().includes('ipad')) return ['fab', 'apple'];
    return ['fas', 'desktop'];
};

const getBrowserIcon = (browser: string | undefined) => {
    if (!browser) return ['fas', 'desktop'];
    const lowerBrowser = browser.toLowerCase();
    if (lowerBrowser.includes('chrome') && !lowerBrowser.includes('edge')) return ['fab', 'chrome'];
    if (lowerBrowser.includes('firefox')) return ['fab', 'firefox'];
    if (lowerBrowser.includes('safari') && !lowerBrowser.includes('chrome')) return ['fab', 'safari'];
    if (lowerBrowser.includes('edge')) return ['fab', 'edge'];
    if (lowerBrowser.includes('ie') || lowerBrowser.includes('internet explorer') || lowerBrowser.includes('trident')) return ['fab', 'internet-explorer'];
    return ['fas', 'desktop'];
};

const fetchQQAvatar = async (email: string, username: string, target: 'new' | 'reply') => {
    if (!email) return;
    const qqMatch = email.match(/(\d+)@qq\.com$/i);
    if (qqMatch && qqMatch[1]) {
        const qqNumber = qqMatch[1];
        const avatarUrl = `https://yunyan.icu/HTML/api/qqtx.php?qq=${qqNumber}`;

        try {
            const img = new Image();
            img.src = avatarUrl;
            img.onload = () => {
                if (target === 'new') {
                    newComment.value.avatar = avatarUrl;
                } else {
                    replyComment.value.avatar = avatarUrl;
                }
            };
            img.onerror = () => {
                setDefaultAvatar(username, target);
            };
        } catch (error) {
            console.error('获取QQ头像失败:', error);
            setDefaultAvatar(username, target);
        }
    } else {
        setDefaultAvatar(username, target);
    }
};

const setDefaultAvatar = (username: string, target: 'new' | 'reply') => {
    const avatar = `https://api.dicebear.com/7.x/bottts/svg?seed=${username}`;
    if (target === 'new') {
        newComment.value.avatar = avatar;
    } else {
        replyComment.value.avatar = avatar;
    }
};

const fetchComments = async () => {
    try {
        const res: any = await http?.get('/comments');
        if (res.data.code === 1) {
            const currentOS = getOS();
            const currentBrowser = getBrowser();
            comments.value = res.data.data.sort((a: Comment, b: Comment) => {
                const timeA = new Date(a.time).getTime();
                const timeB = new Date(b.time).getTime();
                return timeB - timeA;
            }).map((comment: Comment) => {
                const processedComment = {
                    ...comment,
                    os: comment.os || currentOS,
                    browser: comment.browser || currentBrowser
                };
                if (processedComment.replies && processedComment.replies.length > 0) {
                    processedComment.replies = processedComment.replies.map(reply => ({
                        ...reply,
                        os: reply.os || currentOS,
                        browser: reply.browser || currentBrowser
                    }));
                }

                return processedComment;
            });
        }
    } catch (error) {
        ElMessage.error('获取评论失败');
    }
};

const submitComment = async () => {
    if (!newComment.value.content.trim() || !newComment.value.username.trim()) {
        ElMessage.error('评论内容和昵称为必填项')
        return;
    }
    if (!newComment.value.avatar) {
        setDefaultAvatar(newComment.value.username, 'new');
    }
    try {
        const commentData = {
            content: newComment.value.content,
            username: newComment.value.username,
            email: newComment.value.email,
            avatar: newComment.value.avatar,
            os: getOS(),
            browser: getBrowser()
        };
        const res: any = await http?.post('/comments', commentData);
        if (res.data.code === 1) {
            ElMessage.success('评论提交成功');
            newComment.value.content = '';
            fetchComments();
        }
    } catch (error) {
        console.log(error);
        ElMessage.error('评论提交失败');
    }
};

const submitReply = async (commentId: number) => {
    if (!replyComment.value.content.trim() || !replyComment.value.username.trim()) {
        ElMessage.error('请填写评论内容和昵称');
        return;
    }
    if (!replyComment.value.avatar) {
        setDefaultAvatar(replyComment.value.username, 'reply');
    }
    try {
        const replyData = {
            content: replyComment.value.content,
            username: replyComment.value.username,
            email: replyComment.value.email,
            avatar: replyComment.value.avatar,
            replyTo: replyToUser.value,
            os: getOS(),
            browser: getBrowser()
        };
        const res: any = await http?.post(`/comments/${commentId}/reply`, replyData);
        if (res.data.code === 1) {
            ElMessage.success('回复成功');
            const targetComment = comments.value.find(c => c.id === commentId);
            if (targetComment) {
                if (!targetComment.replies) {
                    targetComment.replies = [];
                }
                const replyWithSystemInfo = {
                    ...res.data.data,
                    os: getOS(),
                    browser: getBrowser()
                };
                targetComment.replies.push(replyWithSystemInfo);
            }
            cancelReply();
        }
    } catch (error) {
        ElMessage.error('回复失败');
    }
};

const startReply = (comment: Comment) => {
    activeReplyId.value = comment.id;
    replyToUser.value = comment.username;
};

const cancelReply = () => {
    activeReplyId.value = null;
    replyToUser.value = '';
    replyComment.value.content = '';
};

const togglePin = async (commentId: number) => {
    try {
        const currentOS = getOS();
        const currentBrowser = getBrowser();
        const res: any = await http?.post(`/comments/${commentId}/pin`);
        if (res.data.code === 1) {
            ElMessage.success('操作成功');
            comments.value = res.data.data.map((comment: any) => {
                const processedComment = {
                    ...comment,
                    os: comment.os || currentOS,
                    browser: comment.browser || currentBrowser
                };
                if (processedComment.replies && processedComment.replies.length > 0) {
                    processedComment.replies = processedComment.replies.map((reply: any) => ({
                        ...reply,
                        os: reply.os || currentOS,
                        browser: reply.browser || currentBrowser
                    }));
                }

                return processedComment;
            });
        }
    } catch (error) {
        ElMessage.error('操作失败');
    }
};

onMounted(() => {
    fetchQQAvatar(newComment.value.email, newComment.value.username, 'new');
    fetchQQAvatar(replyComment.value.email, replyComment.value.username, 'reply');
    fetchComments();
});
</script>

<style scoped lang="scss">
.comment-board {
    max-width: 800px;
    margin: 0 auto;
    padding: 30px;

    .board-header {
        text-align: center;
        margin-bottom: 30px;

        h2 {
            font-size: 28px;
            color: #4a4a4a;
            font-weight: 600;
            padding-bottom: 10px;
        }
    }

    .comments-container {
        margin-bottom: 40px;

        .comment-item {
            padding: 20px;
            margin-bottom: 20px;
            background-color: #fff;
            border-radius: 8px;
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

            .comment-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 15px;

                .user-info {
                    display: flex;
                    align-items: center;

                    .avatar {
                        width: 50px;
                        height: 50px;
                        border-radius: 50%;
                        overflow: hidden;
                        margin-right: 12px;
                        transition: all 0.6s ease;
                        transform: rotate(0);
                        border: 2px solid #f5f5f5;

                        img {
                            width: 100%;
                            height: 100%;
                            object-fit: cover;
                        }

                        &:hover {
                            transform: rotate(720deg) scale(1.2);
                        }
                    }

                    .username {
                        font-size: 1.3rem;
                        font-weight: 600;
                        color: #333;
                    }
                }

                .system-info {
                    font-size: 13px;
                    color: #888;
                    display: flex;
                    align-items: center;

                    .os,
                    .browser {
                        display: flex;
                        align-items: center;
                        margin-left: 15px;
                    }

                    .os-icon,
                    .browser-icon {
                        margin-right: 5px;
                        color: #888;
                    }
                }
            }

            .comment-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-top: 1px solid #f0f0f0;
                padding-top: 15px;
                margin-top: 15px;

                .comment-time {
                    font-size: 13px;
                    color: #888;
                }

                .comment-actions {
                    display: flex;
                    gap: 10px;

                    .action-btn {
                        padding: 5px 12px;
                        border-radius: 4px;
                        font-size: 13px;
                        cursor: pointer;
                        transition: all 0.2s;
                    }

                    .pin-btn {
                        background-color: #f0f0f0;
                        color: #666;
                        border: 1px solid #ddd;

                        &:hover {
                            background-color: #e0e0e0;
                        }

                        &.pinned {
                            background-color: #8a2be2;
                            color: white;
                            border-color: #8a2be2;
                        }
                    }

                    .reply-btn {
                        background-color: #8a2be2;
                        color: white;
                        border: none;

                        &:hover {
                            background-color: #7a1bd2;
                        }
                    }
                }
            }

            .replies-container {
                margin-top: 15px;
                padding-left: 15px;

                .reply-item {
                    background-color: #f9f9f9;
                    border-radius: 8px;
                    padding: 15px;
                    margin-bottom: 10px;

                    .system-info {
                        color: #888;

                        .os-icon,
                        .browser-icon {
                            color: #888;
                        }
                    }

                    .reply-header {
                        margin-bottom: 8px;
                        display: flex;
                        align-items: center;
                        justify-content: space-between;

                        .system-info {
                            color: #888;

                            .os-icon,
                            .browser-icon {
                                color: #888;
                            }
                        }

                        .user-info {
                            display: flex;
                            align-items: center;

                            .avatar {
                                width: 40px;
                                height: 40px;
                                border-radius: 50%;
                                overflow: hidden;
                                margin-right: 10px;
                                border: 1px solid #e0e0e0;
                                transition: all 0.6s ease;
                                transform: rotate(0);

                                img {
                                    width: 100%;
                                    height: 100%;
                                    object-fit: cover;
                                }

                                &:hover {
                                    transform: rotate(720deg) scale(1.2);
                                }
                            }

                            .username {
                                font-size: 1.15rem;
                                font-weight: 500;
                                color: #555;
                            }
                        }
                    }

                    .reply-content {
                        font-size: 14px;
                        color: #333;
                        line-height: 1.5;

                        .reply-to {
                            color: #8a2be2;
                            font-weight: 500;
                        }
                    }

                    .reply-footer {
                        margin-top: 8px;

                        .reply-time {
                            font-size: 12px;
                            color: #888;
                        }
                    }
                }
            }

            .reply-form {
                border-radius: 12px;
                padding: 20px;
                margin-top: 15px;
                background-color: #f8f9fa;

                .form-group {
                    margin-bottom: 18px;

                    .comment-input {
                        width: 100%;
                        height: 100px;
                        padding: 15px;
                        border: 1px solid #e0e0e0;
                        border-radius: 8px;
                        font-size: 1rem;
                        color: #333;
                        resize: vertical;
                        transition: all 0.3s;
                        background-color: rgba(255, 255, 255, 0.7);

                        &:focus {
                            outline: none;
                            border-color: #8a2be2;
                        }

                        &::placeholder {
                            color: #a0aec0;
                        }
                    }

                    .input-field {
                        width: 100%;
                        padding: 12px 15px;
                        border: 1px solid #e0e0e0;
                        border-radius: 8px;
                        font-size: 1rem;
                        color: #333;
                        transition: all 0.3s;
                        background-color: rgba(255, 255, 255, 0.7);

                        &:focus {
                            outline: none;
                            border-color: #8a2be2;
                            box-shadow: 0 0 0 3px rgba(138, 43, 226, 0.1);
                        }

                        &::placeholder {
                            color: #a0aec0;
                        }
                    }
                }

                .form-row {
                    display: flex;
                    gap: 20px;
                    margin-bottom: 15px;

                    .form-group {
                        flex: 1;
                        margin-bottom: 0;
                    }
                }

                .form-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;

                    .markdown-tip {
                        color: #8a2be2;
                        font-size: 0.9rem;
                        display: flex;
                        align-items: center;
                        gap: 8px;
                    }

                    .action-buttons {
                        display: flex;
                        gap: 10px;
                    }

                    .submit-btn {
                        background: #8a2be2;
                        color: white;
                        border: none;
                        border-radius: 8px;
                        padding: 10px 20px;
                        font-size: 1rem;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s;

                        &:hover {
                            background: #7e26d0;
                        }
                    }

                    .cancel-reply-btn {
                        background: #f5f5f5;
                        color: #666;
                        border: 1px solid #ddd;
                        border-radius: 8px;
                        padding: 10px 20px;
                        font-size: 1rem;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s;

                        &:hover {
                            background: #e0e0e0;
                        }
                    }
                }
            }
        }
    }

    .comment-form {
        background-color: #fff;
        border-radius: 12px;
        padding: 25px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);

        .form-header {
            display: flex;
            align-items: center;
            margin-bottom: 20px;

            .comment-icon {
                font-size: 1.3rem;
                color: #8a2be2;
                margin-right: 10px;
            }

            h3 {
                font-size: 1.5rem;
                color: #4a4a4a;
                font-weight: 600;
                margin: 0;
            }
        }

        .form-group {
            margin-bottom: 18px;

            .comment-input {
                width: 100%;
                height: 120px;
                padding: 15px;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                font-size: 1rem;
                color: #333;
                resize: vertical;
                transition: all 0.3s;

                &:focus {
                    outline: none;
                    border-color: #8a2be2;
                    box-shadow: 0 0 0 3px rgba(138, 43, 226, 0.1);
                }

                &::placeholder {
                    color: #a0aec0;
                }
            }

            .input-field {
                width: 100%;
                padding: 12px 15px;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                font-size: 1rem;
                color: #333;
                transition: all 0.3s;

                &:focus {
                    outline: none;
                    border-color: #8a2be2;
                    box-shadow: 0 0 0 3px rgba(138, 43, 226, 0.1);
                }

                &::placeholder {
                    color: #a0aec0;
                }
            }
        }

        .form-row {
            display: flex;
            gap: 20px;
            margin-bottom: 15px;

            .form-group {
                flex: 1;
                margin-bottom: 0;
            }
        }

        .form-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;

            .markdown-tip {
                color: #8a2be2;
                font-size: 0.9rem;
                display: flex;
                align-items: center;
                gap: 8px;
            }

            .submit-btn {
                background: #8a2be2;
                color: white;
                border: none;
                border-radius: 8px;
                padding: 10px 25px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;

                &:hover {
                    background: #7e26d0;
                }
            }
        }
    }
}

@media (max-width: 768px) {
    .comment-board {
        padding: 20px;

        .comments-container {
            .comment-item {
                padding: 15px;
            }
        }

        .comment-form {
            padding: 20px;

            .form-header {
                margin-bottom: 15px;

                .comment-icon {
                    font-size: 1.5rem;
                }

                h3 {
                    font-size: 1.3rem;
                }
            }

            .form-row {
                flex-direction: column;
                gap: 15px;
                margin-bottom: 10px;
            }

            .form-footer {
                flex-direction: column;
                gap: 15px;
                align-items: flex-start;

                .markdown-tip {
                    margin-bottom: 10px;
                }
            }
        }

        .reply-form {
            padding: 15px;

            .form-row {
                flex-direction: column;
                gap: 15px;
                margin-bottom: 10px;
            }

            .form-footer {
                flex-direction: column;
                gap: 10px;

                .markdown-tip {
                    margin-bottom: 10px;
                }

                .action-buttons {
                    width: 100%;
                    display: flex;
                    gap: 10px;

                    button {
                        flex: 1;
                    }
                }
            }
        }
    }
}

@media (max-width: 768px) {
    .comment-board {
        padding: 15px;
        overflow-x: hidden;

        .comments-container {
            overflow-x: hidden;

            .comment-item {
                padding: 15px;
                overflow: hidden;

                .comment-header {
                    flex-direction: column;
                    align-items: flex-start;

                    .system-info {
                        margin-top: 10px;
                        width: 100%;
                        justify-content: space-between;
                    }
                }

                .comment-content {
                    overflow-x: auto;
                    max-width: 100%;
                    -webkit-overflow-scrolling: touch;

                    .code-container {
                        overflow-x: auto;
                    }

                    table {
                        display: block;
                        overflow-x: auto;
                        width: max-content;
                        max-width: 100%;
                    }
                }

                .replies-container {
                    .reply-item {
                        .reply-header {
                            flex-direction: column;
                            align-items: flex-start;

                            .system-info {
                                margin-top: 8px;
                                width: 100%;
                                justify-content: space-between;
                            }
                        }
                    }
                }

                .reply-form {
                    padding: 12px;
                }
            }
        }

        .comment-form {
            padding: 15px;
        }
    }
}
</style>

<style>
.comment-board .markdown-body {
    padding: 16px;
    border-radius: 6px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    font-size: 16px;
    line-height: 1.5;
    color: #24292e;
    word-wrap: break-word;
    background-color: #fff;
}

.comment-board .markdown-body h1 {
    font-size: 2em;
    margin: 0.67em 0;
    padding-bottom: 0.3em;
    border-bottom: 1px solid #eaecef;
}

.comment-board .markdown-body h2 {
    font-size: 1.5em;
    margin: 0.83em 0;
    padding-bottom: 0.3em;
    border-bottom: 1px solid #eaecef;
}

.comment-board .markdown-body h3 {
    font-size: 1.17em;
    margin: 1em 0;
}

.comment-board .markdown-body h4 {
    font-size: 1em;
    margin: 1.33em 0;
}

.comment-board .markdown-body h5 {
    font-size: 0.83em;
    margin: 1.67em 0;
}

.comment-board .markdown-body h6 {
    font-size: 0.67em;
    margin: 2.33em 0;
}

.comment-board .markdown-body p {
    margin: 1em 0;
    line-height: 1.7;
}

.comment-board .markdown-body a {
    color: #0366d6;
    text-decoration: none;
}

.comment-board .markdown-body a:hover {
    text-decoration: underline;
}

.comment-board .markdown-body strong {
    font-weight: 600;
}

.comment-board .markdown-body em {
    font-style: italic;
}

.comment-board .markdown-body del {
    text-decoration: line-through;
}

.comment-board .markdown-body blockquote {
    margin: 0;
    padding: 0 1em;
    color: #6a737d;
    border-left: 0.25em solid #dfe2e5;
}

.comment-board .markdown-body ul,
.comment-board .markdown-body ol {
    padding-left: 2em;
    margin: 1em 0;
}

.comment-board .markdown-body li {
    margin-bottom: 0.25em;
    line-height: 1.7;
}

.comment-board .markdown-body img {
    max-width: 100%;
    box-sizing: content-box;
    background-color: #fff;
    border-radius: 4px;
}

.comment-board .markdown-body table {
    display: block;
    width: 100%;
    overflow: auto;
    border-collapse: collapse;
    margin: 1em 0;
    border-spacing: 0;
}

.comment-board .markdown-body table th {
    font-weight: 600;
    padding: 6px 13px;
    border: 1px solid #dfe2e5;
    background-color: #f6f8fa;
}

.comment-board .markdown-body table td {
    padding: 6px 13px;
    border: 1px solid #dfe2e5;
}

.comment-board .markdown-body table tr {
    background-color: #fff;
    border-top: 1px solid #c6cbd1;
}

.comment-board .markdown-body table tr:nth-child(2n) {
    background-color: #f6f8fa;
}

.comment-board .markdown-body hr {
    height: 0.25em;
    padding: 0;
    margin: 24px 0;
    background-color: #e1e4e8;
    border: 0;
}

.comment-board .markdown-body pre {
    padding: 16px;
    overflow: auto;
    font-size: 85%;
    line-height: 1.45;
    background-color: #f6f8fa;
    border-radius: 6px;
    position: relative;
}

.comment-board .markdown-body code {
    padding: 0.2em 0.4em;
    margin: 0;
    font-size: 85%;
    background-color: rgba(27, 31, 35, 0.05);
    border-radius: 3px;
    font-family: ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, Liberation Mono, monospace;
}

.comment-board .markdown-body pre code {
    padding: 0;
    margin: 0;
    font-size: 100%;
    background: transparent;
    border-radius: 0;
}

.comment-board .markdown-body kbd {
    display: inline-block;
    padding: 3px 5px;
    font-size: 11px;
    line-height: 10px;
    color: #444d56;
    vertical-align: middle;
    background-color: #fafbfc;
    border: solid 1px #d1d5da;
    border-bottom-color: #c6cbd1;
    border-radius: 3px;
    box-shadow: inset 0 -1px 0 #c6cbd1;
}

.comment-board .markdown-body .code-block {
    background: #1f1f1f;
    color: #dcdcdc;
    font-family: ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, Liberation Mono, monospace;
    line-height: 1.5;
    padding: 1em;
    border-radius: 6px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin: 1em 0;
}

.comment-board .markdown-body .code-block code {
    display: block;
    position: relative;
    background: transparent;
    padding: 0;
    font-size: 14px;
}

.comment-board .markdown-body .code-block ol {
    list-style: none;
    padding: 0;
    margin: 0;
    counter-reset: line;
}

.comment-board .markdown-body .code-block li {
    padding-left: 3em;
    position: relative;
    white-space: pre;
}

.comment-board .markdown-body .line-num {
    position: absolute;
    left: 0;
    top: 0;
    width: 2.5em;
    text-align: right;
    color: #9e9e9e;
    font-size: 0.85em;
    line-height: inherit;
    padding-right: 0.5em;
    user-select: none;
}

.comment-board .markdown-body .line-num::before {
    content: counter(line);
    counter-increment: line;
}

.code-container {
    position: relative;
    overflow: auto;
    background: #1f1f1f;
    border-radius: 6px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin: 1em 0;
}

.comment-board .markdown-body .code-header {
    position: sticky;
    top: 0;
    z-index: 10;
    background: #1f1f1f;
    padding: 0.5em 1em;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #333;
}

.comment-board .markdown-body .code-lang {
    text-transform: uppercase;
    font-weight: bold;
    color: #dcdcdc;
    font-size: 0.85em;
    position: relative;
    z-index: 1;
}

.comment-board .markdown-body .copy-btn {
    background: transparent;
    border: 1px solid #555;
    color: #dcdcdc;
    padding: 0.25em 0.75em;
    border-radius: 3px;
    cursor: pointer;
    font-size: 0.85em;
    transition: all 0.2s;
    position: relative;
    z-index: 1;
}

.comment-board .markdown-body .copy-btn:hover {
    background: #444;
}

.comment-board .markdown-body .copy-btn.copied {
    background: #4caf50;
    border-color: #4caf50;
}

.comment-board .markdown-body katex-formula,
.comment-board .markdown-body katex-formula-ml {
    overflow: auto;
}

.comment-board .markdown-body katex-formula {
    font-size: 1.1em;
    text-indent: 0;
    text-rendering: auto;
    font-family: KaTeX_Main, "Times New Roman", serif;
}

.comment-board .markdown-body katex-formula-ml {
    font-size: 1.2em;
    display: block;
    text-align: center;
    margin: 1em 0;
}

@media (max-width: 768px) {
    .comment-board .markdown-body {
        overflow-x: auto;

        .code-container {
            overflow-x: auto;
        }

        table {
            display: block;
            overflow-x: auto;
            width: max-content;
            max-width: 100%;
        }
    }

    .code-container {
        overflow-x: auto;

        .hljs {
            overflow-x: auto;

            ol {
                min-width: fit-content;
            }

            li {
                white-space: pre;
            }
        }
    }
}
</style>