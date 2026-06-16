<template>
    <div class="markdown-container">
        <div class="editor-section">
            <h3>Markdown 编辑器</h3>
            <el-input v-model="your_markdown" type="textarea" placeholder="请输入 Markdown 内容..." :rows="10" />
        </div>
        <div class="preview-section">
            <h3>预览效果</h3>
            <div v-html="markdownContent" class="markdown-body"></div>
        </div>
    </div>
</template>

<script setup>
import { marked } from "marked";
import katex from "katex";
import "katex/dist/katex.min.css";
import hljs from "highlight.js";
import 'highlight.js/styles/atom-one-dark.css'
import 'github-markdown-css/github-markdown.css'
import { ref, computed } from 'vue'
const renderer = new marked.Renderer();
renderer.code = function (code) {
    const lang = code.lang || "text";
    const validLang = hljs.getLanguage(lang) ? lang : "text";
    let highlighted;
    try {
        highlighted = hljs.highlight(code.text, { language: validLang }).value;
    } catch (__) {
        highlighted = code.text
    }
    const lines = highlighted.split(/\n/).slice(0, -1);
    let html = lines.map((item, index) => {
        return '<li><span class="line-num" data-line="' + (index + 1) + '"></span>' + item + '</li>';
    }).join('');

    html = '<ol>' + html + '</ol>';
    return [
        '<pre class="hljs code-block">',
        '<code>',
        '<div class="code-header">',
        '<span class="code-lang">' + validLang + '</span>',
        '<button class="copy-btn" onclick="copyCode(this)">复制</button>',
        '</div>',
        html,
        '</code>',
        '</pre>'
    ].join('');
};

window.copyCode = function (button) {
    const codeBlock = button.closest('.code-block').querySelector('code');
    const codeText = Array.from(codeBlock.querySelectorAll('li'))
        .map(li => li.textContent.replace(/^\s*\d+\s*/, ''))
        .join('\n');
    navigator.clipboard.writeText(codeText).then(() => {
        const originalText = button.textContent;
        button.textContent = '已复制';
        button.classList.add('copied');
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('复制失败:', err);
    });
};

marked.setOptions({
    renderer: renderer,
    gfm: true,
    tables: true,
    breaks: true,
    pedantic: false,
    sanitize: false,
    smartLists: true,
});

const your_markdown = ref(`# Welcome to Leanote! 欢迎来到Leanote!

## 1. 排版

**粗体** *斜体* 

~~这是一段错误的文本。~~

引用:

> 引用Leanote官方的话, 为什么要做Leanote, 原因是...

有序列表:
1. 支持Vim
2. 支持Emacs

无序列表:

- 项目1
- 项目2


## 2. 图片与链接

图片:
![leanote](http://leanote.com/images/logo/leanote_icon_blue.png)
链接:

[这是去往Leanote官方博客的链接](http://leanote.leanote.com)

## 3. 标题

以下是各级标题, 最多支持5级标题

\`\`\`
# h1
## h2
### h3
#### h4
##### h4
###### h5
\`\`\`

## 4. 代码

示例:

    function get(key) {
        return m[key];
    }

代码高亮示例:

\`\`\`javascript
/**
* nth element in the fibonacci series.
* @param n >= 0
* @return the nth element, >= 0.
*/
function fib(n) {
  var a = 1, b = 1;
  var tmp;
  while (--n >= 0) {
    tmp = a;
    a += b;
    b = tmp;
  }
  return a;
}

document.write(fib(10));
\`\`\`

\`\`\`python
class Employee:
   empCount = 0

   def __init__(self, name, salary):
        self.name = name
        self.salary = salary
        Employee.empCount += 1
\`\`\`

# 5. Markdown 扩展

Markdown 扩展支持:

* 表格
* 定义型列表
* Html 标签
* 脚注
* 目录
* 时序图与流程图
* MathJax 公式

## 5.1 表格

Item     | Value
-------- | ---
Computer | \$1600
Phone    | \$12
Pipe     | \$1

可以指定对齐方式, 如Item列左对齐, Value列右对齐, Qty列居中对齐

| Item     | Value | Qty   |
| :------- | ----: | :---: |
| Computer | \$1600 |  5    |
| Phone    | \$12   |  12   |
| Pipe     | \$1    |  234  |


## 5.2 定义型列表

名词 1
:   定义 1（左侧有一个可见的冒号和四个不可见的空格）

代码块 2
:   这是代码块的定义（左侧有一个可见的冒号和四个不可见的空格）

        代码块（左侧有八个不可见的空格）

## 5.3 Html 标签

支持在 Markdown 语法中嵌套 Html 标签，譬如，你可以用 Html 写一个纵跨两行的表格：

    <table>
        <tr>
            <th rowspan="2">值班人员</th>
            <th>星期一</th>
            <th>星期二</th>
            <th>星期三</th>
        </tr>
        <tr>
            <td>李强</td>
            <td>张明</td>
            <td>王平</td>
        </tr>
    </table>


<table>
    <tr>
        <th rowspan="2">值班人员</th>
        <th>星期一</th>
        <th>星期二</th>
        <th>星期三</th>
    </tr>
    <tr>
        <td>李强</td>
        <td>张明</td>
        <td>王平</td>
    </tr>
</table>

**提示**, 如果想对图片的宽度和高度进行控制, 你也可以通过img标签, 如:

<img src="http://leanote.com/images/logo/leanote_icon_blue.png" width="50px" />

## 5.4 脚注

Leanote[^footnote]来创建一个脚注
  [^footnote]: Leanote是一款强大的开源云笔记产品.

## 5.5 目录

通过 \`[TOC]\` 在文档中插入目录, 如:

[TOC]

## 5.6 时序图与流程图

\`\`\`sequence
Alice->Bob: Hello Bob, how are you?
Note right of Bob: Bob thinks
Bob-->Alice: I am good thanks!
\`\`\`

流程图:

\`\`\`flow
st=>start: Start
e=>end
op=>operation: My Operation
cond=>condition: Yes or No?

st->op->cond
cond(yes)->e
cond(no)->op
\`\`\`

> **提示:** 更多关于时序图与流程图的语法请参考:

> - [时序图语法](http://bramp.github.io/js-sequence-diagrams/)
> - [流程图语法](http://adrai.github.io/flowchart.js)

## 5.7 MathJax 公式

$ 表示行内公式： 

质能守恒方程可以用一个很简洁的方程式 $E=mc^2$ 来表达。
+ ## 数学公式示例

+ 行内公式：$E = mc^2$

$v_k$


访问 [MathJax](http://meta.math.stackexchange.com/questions/5020/mathjax-basic-tutorial-and-quick-reference) 参考更多使用方法。
`);

const markdownContent = computed(() => {
    const markdownText = your_markdown.value || '';
    var formula = markdownText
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
        return markdownText;
    }
});
</script>

<style scoped>
.markdown-container {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
}

.editor-section,
.preview-section {
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    padding: 16px;
}

.preview-section h3,
.editor-section h3 {
    margin-top: 0;
    border-bottom: 1px solid #eee;
    padding-bottom: 8px;
}

.markdown-body {
    min-height: 200px;
}

.markdown-body {
    padding: 16px;
    border-radius: 6px;
}

.code-block {
    position: relative;
    overflow: auto;
    background: #1f1f1f;
    color: #dcdcdc;
    font-family: Consolas, 'JetBrains Mono', 'Courier New', monospace;
    line-height: 1.5;
    padding: 1em;
    border-radius: 6px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.code-block code {
    display: block;
    position: relative;
}

.code-block ol {
    list-style: none;
    padding: 0;
    margin: 0;
}

.code-block li {
    padding-left: 3em;
    position: relative;
    white-space: pre;
}

.line-num {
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

.line-num::before {
    content: attr(data-line);
}

::v-deep(.code-header) {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5em;
    padding-bottom: 0.5em;
    border-bottom: 1px solid #333;
    position: relative;
    z-index: 1;
}

::v-deep(.code-lang) {
    text-transform: uppercase;
    font-weight: bold;
    color: #dcdcdc;
    font-size: 0.85em;
    position: relative;
    z-index: 1;
}

::v-deep(.copy-btn) {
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

::v-deep(.copy-btn:hover) {
    background: #444;
}

::v-deep(.copy-btn.copied) {
    background: #4caf50;
    border-color: #4caf50;
}

katex-formula,
katex-formula-ml {
    overflow: auto;
}

katex-formula {
    font-size: 1.1em;
    text-indent: 0;
    text-rendering: auto;
}

katex-formula-ml {
    font-size: 1.2em;
    display: block;
    text-align: center;
    margin: 1em 0;
}
</style>