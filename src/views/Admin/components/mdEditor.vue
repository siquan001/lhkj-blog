<template>
    <div class="md-editor-container">
        <div class="header">
            <div class="left">
                <img src="https://leanote.com/public/upload/520/52d26b4e99c37b609a000001/images/logo/2e8a1c7fe014112ec803716da583e0aa.jpeg"
                    alt="Logo" class="logo" />
                <input v-model="articleTitle" placeholder="请输入文章标题..." class="title-input" />
            </div>
            <div class="right">
                <button @click="publishArticle" class="publish-btn">发布文章</button>
            </div>
        </div>

        <div class="Editor">
            <v-md-editor v-model="text" class="editor" :height="editorHeight"></v-md-editor>
        </div>

        <!-- 文章元数据区域 - 在编辑器下方 -->
        <div class="article-meta">
            <div class="meta-row">
                <!-- 左侧：分类、状态、标签 -->
                <div class="meta-group">
                    <div class="meta-item">
                        <label>分类:</label>
                        <div class="classification-container">
                            <select v-model="classificationId" class="classification-select"
                                @change="handleCategoryChange">
                                <option value="">请选择分类</option>
                                <option v-for="category in categories" :key="category.id" :value="category.id">
                                    {{ category.name }}
                                </option>
                                <option value="new">新建分类</option>
                            </select>
                            <input v-if="showNewCategoryInput" v-model="newCategoryName" placeholder="输入新分类名称"
                                class="new-category-input" />
                            <button v-if="showNewCategoryInput" @click="addNewCategory" class="add-category-btn">
                                添加
                            </button>
                        </div>
                    </div>

                    <div class="meta-item">
                        <label>状态:</label>
                        <select v-model="status" class="status-select">
                            <option value="public">公开</option>
                            <option value="private">私密</option>
                        </select>
                    </div>

                    <div class="meta-item">
                        <label>标签:</label>
                        <input v-model="tagList" placeholder="英文逗号分隔标签..." class="tag-input" />
                    </div>
                </div>
                
                <div class="cover-upload-container">
                    <div class="upload-header">
                        <span class="upload-title">添加封面</span>
                        <el-tooltip content="建议尺寸：1200×630像素" placement="top">
                            <el-icon class="question-icon">
                                <QuestionFilled />
                            </el-icon>
                        </el-tooltip>
                        <div v-if="coverImageUrl" class="preview-btn-container">
                            <el-button @click="showCoverPreview" class="preview-btn">
                                <el-icon>
                                    <View />
                                </el-icon>
                                <span>预览封面</span>
                            </el-button>
                        </div>
                    </div>

                    <div class="upload-container">
                        <el-upload class="cover-upload" action="#" :show-file-list="false"
                            :on-change="handleCoverUpload" :auto-upload="false" accept="image/*">
                            <div class="upload-area">
                                <div v-if="!coverImageUrl" class="upload-placeholder">
                                    <el-icon class="plus-icon">
                                        <Plus />
                                    </el-icon>
                                    <div class="upload-text">点击上传封面</div>
                                </div>
                                <div v-else class="cover-preview-container">
                                    <img :src="coverImageUrl" alt="封面预览" class="cover-thumbnail" />
                                    <div class="cover-overlay">
                                        <el-icon class="reupload-icon">
                                            <Refresh />
                                        </el-icon>
                                        <span>更换封面</span>
                                    </div>
                                </div>
                            </div>
                        </el-upload>
                    </div>
                </div>
            </div>
        </div>
        <el-dialog v-model="showCoverPreviewDialog" title="封面预览" width="60%" align-center>
            <div class="cover-preview-dialog">
                <img :src="coverImageUrl" alt="封面预览" class="cover-preview-image" />
            </div>
        </el-dialog>

        <el-dialog v-model="showTagDialog" title="提醒" width="30%" align-center>
            <span>您还没有填写标签，是否继续发布？</span>
            <template #footer>
                <span class="dialog-footer">
                    <el-button @click="showTagDialog = false">取消</el-button>
                    <el-button type="primary" @click="confirmPublish">继续发布</el-button>
                </span>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { ElMessage, ElDialog, ElButton, ElUpload, ElIcon, ElTooltip } from "element-plus";
import { Plus, QuestionFilled, Refresh, View } from '@element-plus/icons-vue';
import { useRouter } from "vue-router";

interface Category {
    id: string;
    name: string;
}

const articleTitle = ref<string>("");
const text = ref<string>("");
const tagList = ref<string>("");
const windowWidth = ref<number>(window.innerWidth);
const showTagDialog = ref<boolean>(false);
const showCoverPreviewDialog = ref<boolean>(false);
const router = useRouter();
const author = "凌寒科技";

// 分类相关
const classificationId = ref<string>("");
const categories = ref<Category[]>([
    { id: "1", name: "技术" },
    { id: "2", name: "生活" },
    { id: "3", name: "随笔" },
    { id: "4", name: "教程" }
]);
const showNewCategoryInput = ref<boolean>(false);
const newCategoryName = ref<string>("");

// 封面相关
const status = ref<string>("public");
const imgUuid = ref<string>("");
const coverImageUrl = ref<string>("");

const editorHeight = computed<string>(() => {
    // 调整高度计算以适应新的布局
    if (windowWidth.value < 768) {
        return "calc(100vh - 280px)";
    } else {
        return "calc(100vh - 250px)";
    }
});

const handleResize = (): void => {
    windowWidth.value = window.innerWidth;
};

onMounted(() => {
    window.addEventListener("resize", handleResize);
});

onBeforeUnmount(() => {
    window.removeEventListener("resize", handleResize);
});

const handleCoverUpload = (file: any): void => {
    // 模拟上传过程
    const reader = new FileReader();
    reader.onload = (e) => {
        if (e.target?.result) {
            coverImageUrl.value = e.target.result as string;
            imgUuid.value = generateUUID();
            ElMessage.success("封面上传成功");
        }
    };
    reader.readAsDataURL(file.raw);
};

// 显示封面预览
const showCoverPreview = (): void => {
    if (coverImageUrl.value) {
        showCoverPreviewDialog.value = true;
    } else {
        ElMessage.warning("请先上传封面图片");
    }
};

// 生成 UUID 的简单函数
const generateUUID = (): string => {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c == "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
};

// 分类选择变化处理
const handleCategoryChange = (event: Event): void => {
    const value = (event.target as HTMLSelectElement).value;
    if (value === "new") {
        showNewCategoryInput.value = true;
        classificationId.value = "";
    } else {
        showNewCategoryInput.value = false;
    }
};

// 添加新分类
const addNewCategory = (): void => {
    if (!newCategoryName.value.trim()) {
        ElMessage.warning("请输入分类名称");
        return;
    }

    // 检查是否已存在同名分类
    if (categories.value.some(cat => cat.name.toLowerCase() === newCategoryName.value.toLowerCase())) {
        ElMessage.warning("该分类已存在");
        return;
    }

    const newId = (categories.value.length + 1).toString();
    const newCategory = {
        id: newId,
        name: newCategoryName.value
    };

    categories.value.push(newCategory);
    classificationId.value = newId;
    showNewCategoryInput.value = false;
    newCategoryName.value = "";
    ElMessage.success(`分类 "${newCategory.name}" 添加成功`);
};

const publishArticle = (): void => {
    if (!articleTitle.value || !text.value) {
        ElMessage.error("请填写标题和内容");
        return;
    }

    if (!classificationId.value) {
        ElMessage.error("请选择文章分类");
        return;
    }

    if (!tagList.value.trim()) {
        showTagDialog.value = true;
    } else {
        executePublish();
    }
};

const confirmPublish = (): void => {
    showTagDialog.value = false;
    executePublish();
};

const executePublish = (): void => {
    const tags = tagList.value
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);

    const articleData = {
        title: articleTitle.value,
        content: text.value,
        classificationId: classificationId.value,
        tags: tags,
        status: status.value,
        author: author,
        imgUuid: imgUuid.value,
        timestamp: Date.now(),
    };

    const articleJson = JSON.stringify(articleData, null, 2);
    console.log(articleJson);

    ElMessage.success("文章发布成功");
};
</script>

<style scoped lang="scss">
.md-editor-container {
    height: 100vh;
    display: flex;
    flex-direction: column;
    background-color: #f8f9fa;

    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 20px;
        background-color: white;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        flex-wrap: wrap;
        gap: 15px;

        .left {
            display: flex;
            align-items: center;
            flex-grow: 1;
            min-width: 0;

            .logo {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                object-fit: cover;
                flex-shrink: 0;
            }

            .title-input {
                margin-left: 15px;
                border: none;
                outline: none;
                font-size: 18px;
                font-weight: bold;
                flex-grow: 1;
                min-width: 0;
                padding: 8px 12px;
                background-color: #f8f9fa;
                border-radius: 4px;
                transition: all 0.3s ease;

                &:focus {
                    background-color: white;
                    box-shadow: 0 0 0 2px rgba(89, 137, 225, 0.1);
                }
            }
        }

        .right {
            flex-shrink: 0;

            .publish-btn {
                padding: 10px 20px;
                border: none;
                outline: none;
                background-color: #5989e1;
                color: white;
                border-radius: 5px;
                cursor: pointer;
                transition: all 0.3s ease;
                font-weight: 600;
                white-space: nowrap;

                &:hover {
                    background-color: #3c6edc;
                }
            }
        }
    }

    .Editor {
        flex-grow: 1;
        overflow: auto;
        background-color: white;
        margin: 15px;
        border-radius: 8px;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    }

    .article-meta {
        background-color: white;
        padding: 15px 20px;
        margin: 0 15px 15px;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

        .meta-row {
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 20px;

            .meta-group {
                display: flex;
                flex-wrap: wrap;
                gap: 15px;
                flex: 1;
                min-width: 300px;

                .meta-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    min-width: 200px;

                    label {
                        font-weight: 500;
                        white-space: nowrap;
                        min-width: 40px;
                    }

                    .classification-container {
                        display: flex;
                        gap: 10px;
                        flex-wrap: wrap;
                        align-items: center;

                        .classification-select {
                            padding: 6px 10px;
                            border: 1px solid #dcdfe6;
                            border-radius: 4px;
                            outline: none;
                            background-color: white;
                            min-width: 150px;

                            &:focus {
                                border-color: #5989e1;
                            }
                        }

                        .new-category-input {
                            padding: 6px 10px;
                            border: 1px solid #dcdfe6;
                            border-radius: 4px;
                            outline: none;
                            min-width: 150px;

                            &:focus {
                                border-color: #5989e1;
                            }
                        }

                        .add-category-btn {
                            padding: 6px 12px;
                            background-color: #f0f0f0;
                            border: 1px solid #dcdfe6;
                            border-radius: 4px;
                            cursor: pointer;
                            transition: all 0.3s ease;

                            &:hover {
                                background-color: #e0e0e0;
                            }
                        }
                    }

                    .status-select {
                        padding: 6px 10px;
                        border: 1px solid #dcdfe6;
                        border-radius: 4px;
                        outline: none;
                        background-color: white;
                        min-width: 100px;
                    }

                    .tag-input {
                        flex-grow: 1;
                        padding: 8px 12px;
                        border: 1px solid #dcdfe6;
                        border-radius: 4px;
                        outline: none;
                        background-color: white;
                        transition: all 0.3s ease;

                        &:focus {
                            box-shadow: 0 0 0 2px rgba(89, 137, 225, 0.1);
                        }
                    }
                }
            }

            .cover-upload-container {
                flex: 0 0 300px;
                min-width: 300px;

                .upload-header {
                    display: flex;
                    align-items: center;
                    margin-bottom: 10px;

                    .upload-title {
                        font-weight: 500;
                        font-size: 16px;
                    }

                    .question-icon {
                        margin: 0 10px 0 5px;
                        color: #909399;
                        cursor: pointer;
                    }
                }

                .preview-btn-container {
                    .preview-btn {
                        display: flex;
                        align-items: center;
                        gap: 5px;
                        background-color: #f0f0f0;
                        color: #606266;
                        border: 1px solid #dcdfe6;
                        padding: 8px 12px;
                        border-radius: 4px;
                        cursor: pointer;
                        transition: all 0.3s ease;

                        &:hover {
                            background-color: #e0e0e0;
                            border-color: #c0c4cc;
                        }

                        .el-icon {
                            margin-right: 5px;
                        }
                    }
                }

                .upload-container {
                    display: flex;
                    gap: 10px;
                    align-items: flex-start;

                    .cover-upload {
                        .upload-area {
                            min-width: 300px;
                            height: 150px;
                            border: 1px dashed #dcdfe6;
                            border-radius: 6px;
                            background-color: #f5f7fa;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            cursor: pointer;
                            transition: all 0.3s ease;
                            overflow: hidden;
                            position: relative;

                            &:hover {
                                border-color: #5989e1;
                                background-color: #ecf5ff;
                            }

                            .upload-placeholder {
                                display: flex;
                                flex-direction: column;
                                align-items: center;
                                color: #606266;

                                .plus-icon {
                                    font-size: 36px;
                                    margin-bottom: 10px;
                                }

                                .upload-text {
                                    font-size: 14px;
                                }
                            }

                            .cover-preview-container {
                                width: 100%;
                                height: 100%;
                                position: relative;

                                .cover-thumbnail {
                                    width: 100%;
                                    height: 100%;
                                    object-fit: cover;
                                }

                                .cover-overlay {
                                    position: absolute;
                                    top: 0;
                                    left: 0;
                                    width: 100%;
                                    height: 100%;
                                    background-color: rgba(0, 0, 0, 0.5);
                                    display: flex;
                                    flex-direction: column;
                                    align-items: center;
                                    justify-content: center;
                                    color: white;
                                    opacity: 0;
                                    transition: opacity 0.3s ease;

                                    .reupload-icon {
                                        font-size: 24px;
                                        margin-bottom: 5px;
                                    }
                                }

                                &:hover .cover-overlay {
                                    opacity: 1;
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    .cover-preview-dialog {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px;

        .cover-preview-image {
            max-width: 100%;
            max-height: 70vh;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
    }

    @media (max-width: 992px) {
        .article-meta {
            .meta-row {
                .meta-group {
                    flex: 1 1 100%;
                }

                .cover-upload-container {
                    flex: 1 1 100%;
                    margin-top: 20px;
                }
            }
        }
    }

    @media (max-width: 768px) {
        .header {
            padding: 12px 15px;

            .left {
                .logo {
                    width: 35px;
                    height: 35px;
                }

                .title-input {
                    font-size: 16px;
                    margin-left: 10px;
                    padding: 6px 10px;
                }
            }

            .right {
                .publish-btn {
                    padding: 8px 16px;
                    font-size: 14px;
                }
            }
        }

        .Editor {
            margin: 10px;
        }

        .article-meta {
            padding: 12px 15px;
            margin: 0 10px 10px;

            .meta-row {
                flex-direction: column;
                gap: 15px;

                .meta-group {
                    width: 100%;

                    .meta-item {
                        width: 100%;
                        min-width: unset;

                        .classification-container {
                            flex-direction: column;
                            align-items: flex-start;
                            gap: 10px;
                        }
                    }
                }

                .cover-upload-container {
                    width: 100%;
                    margin-top: 0;

                    .upload-container {
                        flex-direction: column;
                        gap: 10px;

                        .cover-upload {
                            .upload-area {
                                height: 120px;
                            }
                        }

                        .preview-btn-container {
                            align-self: flex-start;
                        }
                    }
                }
            }
        }
    }

    @media (max-width: 480px) {
        .header {
            flex-direction: column;
            align-items: stretch;
            gap: 10px;

            .left {
                margin-bottom: 5px;
                flex-wrap: wrap;

                .title-input {
                    margin-left: 10px;
                    flex-basis: 100%;
                    order: 1;
                    margin-top: 10px;
                }
            }

            .right {
                display: flex;
                justify-content: flex-end;
            }
        }
    }
}
</style>