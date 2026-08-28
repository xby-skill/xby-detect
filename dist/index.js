/**
 * xby-detect — DeepSeek Harness OCR 插件
 *
 * 检测工具集
 * 包括日常物体检测、昆虫识别、植物识别、动物识别、电动自行车检测、手机检测、手势检测、火焰检测、香烟检测、人头人体检测、野生动物检测、鸟类识别、宠物情绪识别、菜品识别、安全帽人体检测、行人检测、反光衣检测、车辆检测、图像分类、目标检测、旋转目标检测、人体姿态估计和万物识别。
 *
 * # 使用方法
 *
 * 1. 安装插件：
 *    dsh plugin --profile web add xby-detect
 *
 * 2. 在聊天中告诉 agent 你的 API 密钥：
 *    "我的小笨羊APIKEY是 xxx"
 *    agent 会自动调用 set_xby_apikey 工具保存密钥
 *
 * 3. 注册的工具：
 *    - set_xby_apikey     — 在聊天中设置 API 密钥（自动持久化）
 *    - daily_object_detection   — 输入一张图像，对其中的人/宠物/车/火焰/纸箱进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。
 *    - daily_object_detection_for_data_base64   — 输入一张图像，对其中的人/宠物/车/火焰/纸箱进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。
 *    - daily_object_detection_for_data_file   — 输入一张图像，对其中的人/宠物/车/火焰/纸箱进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。
 *    - insect_recognition   — 识别昆虫或其他节肢动物名称（或所属目, 科, 属, 种）。 需要输入图片文件链接。
 *    - insect_recognition_for_data_base64   — 识别昆虫或其他节肢动物名称（或所属目, 科, 属, 种）。 需要输入图片文件的BASE64编码。
 *    - insect_recognition_for_data_file   — 识别昆虫或其他节肢动物名称（或所属目, 科, 属, 种）。 需要输入图片文件的文件路径。
 *    - plant_recognition   — 识别植物名称（或所属科, 属, 种或亚种）。 需要输入图片文件链接。
 *    - plant_recognition_for_data_base64   — 识别植物名称（或所属科, 属, 种或亚种）。 需要输入图片文件的BASE64编码。
 *    - plant_recognition_for_data_file   — 识别植物名称（或所属科, 属, 种或亚种）。 需要输入图片文件的文件路径。
 *    - animal_recognition   — 对含有动物的图像进行标签识别，无需任何额外输入，输出动物的类别标签。 需要输入图片文件链接。
 *    - animal_recognition_for_data_base64   — 对含有动物的图像进行标签识别，无需任何额外输入，输出动物的类别标签。 需要输入图片文件的BASE64编码。
 *    - animal_recognition_for_data_file   — 对含有动物的图像进行标签识别，无需任何额外输入，输出动物的类别标签。 需要输入图片文件的文件路径。
 *    - cellphone_detection   — 输入一张图像，对其中的手机进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。
 *    - cellphone_detection_for_data_base64   — 输入一张图像，对其中的手机进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。
 *    - cellphone_detection_for_data_file   — 输入一张图像，对其中的手机进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。
 *    - ebike_detection   — 输入一张图像，对其中的电动自行车进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。
 *    - ebike_detection_for_data_base64   — 输入一张图像，对其中的电动自行车进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。
 *    - ebike_detection_for_data_file   — 输入一张图像，对其中的电动自行车进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。
 *    - fire_detection   — 检测各类通用场景中出现的火焰，最佳使用场景：安防摄像头、交通摄像头视角。 需要输入图片文件链接。
 *    - fire_detection_for_data_base64   — 检测各类通用场景中出现的火焰，最佳使用场景：安防摄像头、交通摄像头视角。 需要输入图片文件的BASE64编码。
 *    - fire_detection_for_data_file   — 检测各类通用场景中出现的火焰，最佳使用场景：安防摄像头、交通摄像头视角。 需要输入图片文件的文件路径。
 *    - general_recognition   — 对包含主体物体的图像进行标签识别，输出主体物体的类别标签，目前已经覆盖了5万多类的物体类别。 需要输入图片文件链接。
 *    - general_recognition_for_data_base64   — 对包含主体物体的图像进行标签识别，输出主体物体的类别标签，目前已经覆盖了5万多类的物体类别。 需要输入图片文件的BASE64编码。
 *    - general_recognition_for_data_file   — 对包含主体物体的图像进行标签识别，输出主体物体的类别标签，目前已经覆盖了5万多类的物体类别。 需要输入图片文件的文件路径。
 *    - gesture_detection   — 输入一张图像，对其中的手势进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。
 *    - gesture_detection_for_data_base64   — 输入一张图像，对其中的手势进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。
 *    - gesture_detection_for_data_file   — 输入一张图像，对其中的手势进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。
 *    - head_person_detection   — 输入一张图像，对其中的人头人体进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。
 *    - head_person_detection_for_data_base64   — 输入一张图像，对其中的人头人体进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。
 *    - head_person_detection_for_data_file   — 输入一张图像，对其中的人头人体进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。
 *    - smoking_detection   — 输入一张图像，对其中的香烟目标进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。
 *    - smoking_detection_for_data_base64   — 输入一张图像，对其中的香烟目标进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。
 *    - smoking_detection_for_data_file   — 输入一张图像，对其中的香烟目标进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。
 *    - wild_animals_detection   — 输入一张图像，输出图像中所有识别到的野生动物的检测框、置信度及标签。 需要输入图片文件链接。
 *    - wild_animals_detection_for_data_base64   — 输入一张图像，输出图像中所有识别到的野生动物的检测框、置信度及标签。 需要输入图片文件的BASE64编码。
 *    - wild_animals_detection_for_data_file   — 输入一张图像，输出图像中所有识别到的野生动物的检测框、置信度及标签。 需要输入图片文件的文件路径。
 *    - bird_detection   — 检测并识别图片中的鸟类。 需要输入图片文件链接。
 *    - bird_detection_for_data_base64   — 检测并识别图片中的鸟类。 需要输入图片文件的BASE64编码。
 *    - bird_detection_for_data_file   — 检测并识别图片中的鸟类。 需要输入图片文件的文件路径。
 *    - pet_emotion_recognition   — 识别宠物面部表情，输出 4 类情绪: Angry / Happy / Relaxed / Sad。 需要输入图片文件链接。
 *    - pet_emotion_recognition_for_data_base64   — 识别宠物面部表情，输出 4 类情绪: Angry / Happy / Relaxed / Sad。 需要输入图片文件的BASE64编码。
 *    - pet_emotion_recognition_for_data_file   — 识别宠物面部表情，输出 4 类情绪: Angry / Happy / Relaxed / Sad。 需要输入图片文件的文件路径。
 *    - dish_recognition   — 菜品识别，输出可能的菜品名称及概率。 需要输入图片文件链接。
 *    - dish_recognition_for_data_base64   — 菜品识别，输出可能的菜品名称及概率。 需要输入图片文件的BASE64编码。
 *    - dish_recognition_for_data_file   — 菜品识别，输出可能的菜品名称及概率。 需要输入图片文件的文件路径。
 *    - helmet_head_person_detection   — 输入一张图像，对其中的人体、头部和安全帽进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。
 *    - helmet_head_person_detection_for_data_base64   — 输入一张图像，对其中的人体、头部和安全帽进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。
 *    - helmet_head_person_detection_for_data_file   — 输入一张图像，对其中的人体、头部和安全帽进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。
 *    - detect_pedestrian   — 输入一张图像，检测图像中的行人，输出所有目标的检测框、置信度和标签。 需要输入图片文件链接。
 *    - detect_pedestrian_for_data_base64   — 输入一张图像，检测图像中的行人，输出所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。
 *    - detect_pedestrian_for_data_file   — 输入一张图像，检测图像中的行人，输出所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。
 *    - detect_reflective_vest   — 输入一张图像，检测人员是否穿戴反光衣，输出图片中所有目标的检测框、置信度和标签（safe/unsafe）。 需要输入图片文件链接。
 *    - detect_reflective_vest_for_data_base64   — 输入一张图像，检测人员是否穿戴反光衣，输出图片中所有目标的检测框、置信度和标签（safe/unsafe）。 需要输入图片文件的BASE64编码。
 *    - detect_reflective_vest_for_data_file   — 输入一张图像，检测人员是否穿戴反光衣，输出图片中所有目标的检测框、置信度和标签（safe/unsafe）。 需要输入图片文件的文件路径。
 *    - detect_vehicle   — 输入一张图像，检测图像中的车辆类型（car/truck/bus/motorbike/tricycle/carplate），输出所有目标的检测框、置信度和标签。 需要输入图片文件链接。
 *    - detect_vehicle_for_data_base64   — 输入一张图像，检测图像中的车辆类型（car/truck/bus/motorbike/tricycle/carplate），输出所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。
 *    - detect_vehicle_for_data_file   — 输入一张图像，检测图像中的车辆类型（car/truck/bus/motorbike/tricycle/carplate），输出所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。
 *    - yolo26_classify   — 对图像进行ImageNet 1000类分类，返回Top-5类别和置信度。 需要输入图片文件链接。
 *    - yolo26_classify_for_data_base64   — 对图像进行ImageNet 1000类分类，返回Top-5类别和置信度。 需要输入图片文件的BASE64编码。
 *    - yolo26_classify_for_data_file   — 对图像进行ImageNet 1000类分类，返回Top-5类别和置信度。 需要输入图片文件的文件路径。
 *    - yolo26_detect   — 检测图像中的80类COCO目标（人、车、动物、日常物品等），输出边界框、置信度和类别标签。 需要输入图片文件链接。
 *    - yolo26_detect_for_data_base64   — 检测图像中的80类COCO目标（人、车、动物、日常物品等），输出边界框、置信度和类别标签。 需要输入图片文件的BASE64编码。
 *    - yolo26_detect_for_data_file   — 检测图像中的80类COCO目标（人、车、动物、日常物品等），输出边界框、置信度和类别标签。 需要输入图片文件的文件路径。
 *    - yolo26_obb_detect   — 检测图像中的旋转目标，输出旋转边界框、角度、置信度和类别标签。支持15个目标类别：plane， ship，storage tank，baseball diamond，tennis court，basketball court，ground track field， harbor， bridge，large vehicle，small vehicle， helicopter， roundabout，soccer ball field，swimming pool。 需要输入图片文件链接。
 *    - yolo26_obb_detect_for_data_base64   — 检测图像中的旋转目标，输出旋转边界框、角度、置信度和类别标签。支持15个目标类别：plane， ship，storage tank，baseball diamond，tennis court，basketball court，ground track field， harbor， bridge，large vehicle，small vehicle， helicopter， roundabout，soccer ball field，swimming pool。 需要输入图片文件的BASE64编码。
 *    - yolo26_obb_detect_for_data_file   — 检测图像中的旋转目标，输出旋转边界框、角度、置信度和类别标签。支持15个目标类别：plane， ship，storage tank，baseball diamond，tennis court，basketball court，ground track field， harbor， bridge，large vehicle，small vehicle， helicopter， roundabout，soccer ball field，swimming pool。 需要输入图片文件的文件路径。
 *    - yolo26_pose_estimate   — 检测图像中的人物，输出边界框和关键点坐标。每人有 17 个关键点，每个点代表人体不同的部位，依次为鼻子、左眼、右眼、左耳、右耳、左肩、右肩、左肘、右肘、左腕、右腕、左髋、右髋、左膝、右膝、左脚踝、右脚踝。 需要输入图片文件链接。
 *    - yolo26_pose_estimate_for_data_base64   — 检测图像中的人物，输出边界框和关键点坐标。每人有 17 个关键点，每个点代表人体不同的部位，依次为鼻子、左眼、右眼、左耳、右耳、左肩、右肩、左肘、右肘、左腕、右腕、左髋、右髋、左膝、右膝、左脚踝、右脚踝。 需要输入图片文件的BASE64编码。
 *    - yolo26_pose_estimate_for_data_file   — 检测图像中的人物，输出边界框和关键点坐标。每人有 17 个关键点，每个点代表人体不同的部位，依次为鼻子、左眼、右眼、左耳、右耳、左肩、右肩、左肘、右肘、左腕、右腕、左髋、右髋、左膝、右膝、左脚踝、右脚踝。 需要输入图片文件的文件路径。
 *    - yolo26_segment   — 实例分割比目标检测更进一步，不但要识别图像中的单个对象，还要将其从图像的其余部分中分割出来。对图像中的80类COCO目标进行实例分割，输出边界框、掩膜、置信度和类别标签。 需要输入图片文件链接。
 *    - yolo26_segment_for_data_base64   — 实例分割比目标检测更进一步，不但要识别图像中的单个对象，还要将其从图像的其余部分中分割出来。对图像中的80类COCO目标进行实例分割，输出边界框、掩膜、置信度和类别标签。 需要输入图片文件的BASE64编码。
 *    - yolo26_segment_for_data_file   — 实例分割比目标检测更进一步，不但要识别图像中的单个对象，还要将其从图像的其余部分中分割出来。对图像中的80类COCO目标进行实例分割，输出边界框、掩膜、置信度和类别标签。 需要输入图片文件的文件路径。
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { defineTool } from '@deepseek-ai/dsh-tools';
import { DEFAULT_CONFIG } from './config.js';
import { callApi } from './api.js';
export const name = 'xby-detect';
export const inject = ['tools'];
/** 持久化文件路径 */
function apiKeyFilePath() {
    const dshHome = process.env.DSH_HOME || join(homedir(), '.dsh');
    return join(dshHome, 'storages', 'xby-apikey.json');
}
/** 从持久化文件读取 API 密钥 */
function loadPersistedApiKey() {
    try {
        const file = apiKeyFilePath();
        if (existsSync(file)) {
            const data = JSON.parse(readFileSync(file, 'utf-8'));
            return data.apiKey || '';
        }
    }
    catch { /* 忽略读取错误 */ }
    return '';
}
/** 持久化保存 API 密钥 */
function persistApiKey(apiKey) {
    try {
        const file = apiKeyFilePath();
        const dir = file.substring(0, file.lastIndexOf('/'));
        if (!existsSync(dir))
            mkdirSync(dir, { recursive: true });
        writeFileSync(file, JSON.stringify({ apiKey }, null, 2), 'utf-8');
    }
    catch { /* 忽略写入错误 */ }
}
export function apply(ctx, config) {
    const cfg = { ...DEFAULT_CONFIG, ...config };
    // 优先级：插件配置 > 持久化文件 > 环境变量
    if (!cfg.apiKey)
        cfg.apiKey = loadPersistedApiKey();
    if (!cfg.apiKey && typeof process !== 'undefined' && process.env?.XBY_APIKEY) {
        cfg.apiKey = process.env.XBY_APIKEY;
    }
    // ── 工具 0: set_xby_apikey — 在聊天中设置 API 密钥 ──
    ctx.tools.register(defineTool({
        name: 'set_xby_apikey',
        description: '设置插件的 APIKEY。用户提供密钥后立即调用此工具保存，之后工具即可正常工作。密钥会被持久化，重启后仍然有效。',
        parameters: {
            apiKey: {
                type: 'string',
                required: true,
                description: '小笨羊 APIKEY',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (__args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const apiKey = args.apiKey;
            if (typeof apiKey !== 'string') {
                throw new Error('apiKey 必须是字符串');
            }
            cfg.apiKey = args.apiKey;
            persistApiKey(apiKey);
            return 'APIKEY已设置并持久化保存，现在可以正常使用工具了。';
        },
    }));
    // ── 工具 1: daily_object_detection
    ctx.tools.register(defineTool({
        name: 'daily_object_detection',
        description: '输入一张图像，对其中的人/宠物/车/火焰/纸箱进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'daily_object_detection', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 2: daily_object_detection_for_data_base64
    ctx.tools.register(defineTool({
        name: 'daily_object_detection_for_data_base64',
        description: '输入一张图像，对其中的人/宠物/车/火焰/纸箱进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'daily_object_detection_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 3: daily_object_detection_for_data_file
    ctx.tools.register(defineTool({
        name: 'daily_object_detection_for_data_file',
        description: '输入一张图像，对其中的人/宠物/车/火焰/纸箱进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'daily_object_detection_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 4: insect_recognition
    ctx.tools.register(defineTool({
        name: 'insect_recognition',
        description: '识别昆虫或其他节肢动物名称（或所属目, 科, 属, 种）。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'insect_recognition', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 5: insect_recognition_for_data_base64
    ctx.tools.register(defineTool({
        name: 'insect_recognition_for_data_base64',
        description: '识别昆虫或其他节肢动物名称（或所属目, 科, 属, 种）。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'insect_recognition_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 6: insect_recognition_for_data_file
    ctx.tools.register(defineTool({
        name: 'insect_recognition_for_data_file',
        description: '识别昆虫或其他节肢动物名称（或所属目, 科, 属, 种）。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'insect_recognition_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 7: plant_recognition
    ctx.tools.register(defineTool({
        name: 'plant_recognition',
        description: '识别植物名称（或所属科, 属, 种或亚种）。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'plant_recognition', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 8: plant_recognition_for_data_base64
    ctx.tools.register(defineTool({
        name: 'plant_recognition_for_data_base64',
        description: '识别植物名称（或所属科, 属, 种或亚种）。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'plant_recognition_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 9: plant_recognition_for_data_file
    ctx.tools.register(defineTool({
        name: 'plant_recognition_for_data_file',
        description: '识别植物名称（或所属科, 属, 种或亚种）。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'plant_recognition_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 10: animal_recognition
    ctx.tools.register(defineTool({
        name: 'animal_recognition',
        description: '对含有动物的图像进行标签识别，无需任何额外输入，输出动物的类别标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'animal_recognition', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 11: animal_recognition_for_data_base64
    ctx.tools.register(defineTool({
        name: 'animal_recognition_for_data_base64',
        description: '对含有动物的图像进行标签识别，无需任何额外输入，输出动物的类别标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'animal_recognition_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 12: animal_recognition_for_data_file
    ctx.tools.register(defineTool({
        name: 'animal_recognition_for_data_file',
        description: '对含有动物的图像进行标签识别，无需任何额外输入，输出动物的类别标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'animal_recognition_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 13: cellphone_detection
    ctx.tools.register(defineTool({
        name: 'cellphone_detection',
        description: '输入一张图像，对其中的手机进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'cellphone_detection', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 14: cellphone_detection_for_data_base64
    ctx.tools.register(defineTool({
        name: 'cellphone_detection_for_data_base64',
        description: '输入一张图像，对其中的手机进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'cellphone_detection_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 15: cellphone_detection_for_data_file
    ctx.tools.register(defineTool({
        name: 'cellphone_detection_for_data_file',
        description: '输入一张图像，对其中的手机进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'cellphone_detection_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 16: ebike_detection
    ctx.tools.register(defineTool({
        name: 'ebike_detection',
        description: '输入一张图像，对其中的电动自行车进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'ebike_detection', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 17: ebike_detection_for_data_base64
    ctx.tools.register(defineTool({
        name: 'ebike_detection_for_data_base64',
        description: '输入一张图像，对其中的电动自行车进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'ebike_detection_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 18: ebike_detection_for_data_file
    ctx.tools.register(defineTool({
        name: 'ebike_detection_for_data_file',
        description: '输入一张图像，对其中的电动自行车进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'ebike_detection_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 19: fire_detection
    ctx.tools.register(defineTool({
        name: 'fire_detection',
        description: '检测各类通用场景中出现的火焰，最佳使用场景：安防摄像头、交通摄像头视角。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'fire_detection', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 20: fire_detection_for_data_base64
    ctx.tools.register(defineTool({
        name: 'fire_detection_for_data_base64',
        description: '检测各类通用场景中出现的火焰，最佳使用场景：安防摄像头、交通摄像头视角。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'fire_detection_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 21: fire_detection_for_data_file
    ctx.tools.register(defineTool({
        name: 'fire_detection_for_data_file',
        description: '检测各类通用场景中出现的火焰，最佳使用场景：安防摄像头、交通摄像头视角。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'fire_detection_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 22: general_recognition
    ctx.tools.register(defineTool({
        name: 'general_recognition',
        description: '对包含主体物体的图像进行标签识别，输出主体物体的类别标签，目前已经覆盖了5万多类的物体类别。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'general_recognition', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 23: general_recognition_for_data_base64
    ctx.tools.register(defineTool({
        name: 'general_recognition_for_data_base64',
        description: '对包含主体物体的图像进行标签识别，输出主体物体的类别标签，目前已经覆盖了5万多类的物体类别。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'general_recognition_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 24: general_recognition_for_data_file
    ctx.tools.register(defineTool({
        name: 'general_recognition_for_data_file',
        description: '对包含主体物体的图像进行标签识别，输出主体物体的类别标签，目前已经覆盖了5万多类的物体类别。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'general_recognition_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 25: gesture_detection
    ctx.tools.register(defineTool({
        name: 'gesture_detection',
        description: '输入一张图像，对其中的手势进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'gesture_detection', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 26: gesture_detection_for_data_base64
    ctx.tools.register(defineTool({
        name: 'gesture_detection_for_data_base64',
        description: '输入一张图像，对其中的手势进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'gesture_detection_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 27: gesture_detection_for_data_file
    ctx.tools.register(defineTool({
        name: 'gesture_detection_for_data_file',
        description: '输入一张图像，对其中的手势进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'gesture_detection_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 28: head_person_detection
    ctx.tools.register(defineTool({
        name: 'head_person_detection',
        description: '输入一张图像，对其中的人头人体进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'head_person_detection', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 29: head_person_detection_for_data_base64
    ctx.tools.register(defineTool({
        name: 'head_person_detection_for_data_base64',
        description: '输入一张图像，对其中的人头人体进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'head_person_detection_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 30: head_person_detection_for_data_file
    ctx.tools.register(defineTool({
        name: 'head_person_detection_for_data_file',
        description: '输入一张图像，对其中的人头人体进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'head_person_detection_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 31: smoking_detection
    ctx.tools.register(defineTool({
        name: 'smoking_detection',
        description: '输入一张图像，对其中的香烟目标进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'smoking_detection', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 32: smoking_detection_for_data_base64
    ctx.tools.register(defineTool({
        name: 'smoking_detection_for_data_base64',
        description: '输入一张图像，对其中的香烟目标进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'smoking_detection_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 33: smoking_detection_for_data_file
    ctx.tools.register(defineTool({
        name: 'smoking_detection_for_data_file',
        description: '输入一张图像，对其中的香烟目标进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'smoking_detection_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 34: wild_animals_detection
    ctx.tools.register(defineTool({
        name: 'wild_animals_detection',
        description: '输入一张图像，输出图像中所有识别到的野生动物的检测框、置信度及标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'wild_animals_detection', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 35: wild_animals_detection_for_data_base64
    ctx.tools.register(defineTool({
        name: 'wild_animals_detection_for_data_base64',
        description: '输入一张图像，输出图像中所有识别到的野生动物的检测框、置信度及标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'wild_animals_detection_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 36: wild_animals_detection_for_data_file
    ctx.tools.register(defineTool({
        name: 'wild_animals_detection_for_data_file',
        description: '输入一张图像，输出图像中所有识别到的野生动物的检测框、置信度及标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'wild_animals_detection_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 37: bird_detection
    ctx.tools.register(defineTool({
        name: 'bird_detection',
        description: '检测并识别图片中的鸟类。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'bird_detection', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 38: bird_detection_for_data_base64
    ctx.tools.register(defineTool({
        name: 'bird_detection_for_data_base64',
        description: '检测并识别图片中的鸟类。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'bird_detection_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 39: bird_detection_for_data_file
    ctx.tools.register(defineTool({
        name: 'bird_detection_for_data_file',
        description: '检测并识别图片中的鸟类。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'bird_detection_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 40: pet_emotion_recognition
    ctx.tools.register(defineTool({
        name: 'pet_emotion_recognition',
        description: '识别宠物面部表情，输出 4 类情绪: Angry / Happy / Relaxed / Sad。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'pet_emotion_recognition', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 41: pet_emotion_recognition_for_data_base64
    ctx.tools.register(defineTool({
        name: 'pet_emotion_recognition_for_data_base64',
        description: '识别宠物面部表情，输出 4 类情绪: Angry / Happy / Relaxed / Sad。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'pet_emotion_recognition_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 42: pet_emotion_recognition_for_data_file
    ctx.tools.register(defineTool({
        name: 'pet_emotion_recognition_for_data_file',
        description: '识别宠物面部表情，输出 4 类情绪: Angry / Happy / Relaxed / Sad。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'pet_emotion_recognition_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 43: dish_recognition
    ctx.tools.register(defineTool({
        name: 'dish_recognition',
        description: '菜品识别，输出可能的菜品名称及概率。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'dish_recognition', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 44: dish_recognition_for_data_base64
    ctx.tools.register(defineTool({
        name: 'dish_recognition_for_data_base64',
        description: '菜品识别，输出可能的菜品名称及概率。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'dish_recognition_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 45: dish_recognition_for_data_file
    ctx.tools.register(defineTool({
        name: 'dish_recognition_for_data_file',
        description: '菜品识别，输出可能的菜品名称及概率。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'dish_recognition_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 46: helmet_head_person_detection
    ctx.tools.register(defineTool({
        name: 'helmet_head_person_detection',
        description: '输入一张图像，对其中的人体、头部和安全帽进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'helmet_head_person_detection', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 47: helmet_head_person_detection_for_data_base64
    ctx.tools.register(defineTool({
        name: 'helmet_head_person_detection_for_data_base64',
        description: '输入一张图像，对其中的人体、头部和安全帽进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'helmet_head_person_detection_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 48: helmet_head_person_detection_for_data_file
    ctx.tools.register(defineTool({
        name: 'helmet_head_person_detection_for_data_file',
        description: '输入一张图像，对其中的人体、头部和安全帽进行检测，输出图片中所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'helmet_head_person_detection_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 49: detect_pedestrian
    ctx.tools.register(defineTool({
        name: 'detect_pedestrian',
        description: '输入一张图像，检测图像中的行人，输出所有目标的检测框、置信度和标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'detect_pedestrian', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 50: detect_pedestrian_for_data_base64
    ctx.tools.register(defineTool({
        name: 'detect_pedestrian_for_data_base64',
        description: '输入一张图像，检测图像中的行人，输出所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'detect_pedestrian_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 51: detect_pedestrian_for_data_file
    ctx.tools.register(defineTool({
        name: 'detect_pedestrian_for_data_file',
        description: '输入一张图像，检测图像中的行人，输出所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'detect_pedestrian_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 52: detect_reflective_vest
    ctx.tools.register(defineTool({
        name: 'detect_reflective_vest',
        description: '输入一张图像，检测人员是否穿戴反光衣，输出图片中所有目标的检测框、置信度和标签（safe/unsafe）。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'detect_reflective_vest', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 53: detect_reflective_vest_for_data_base64
    ctx.tools.register(defineTool({
        name: 'detect_reflective_vest_for_data_base64',
        description: '输入一张图像，检测人员是否穿戴反光衣，输出图片中所有目标的检测框、置信度和标签（safe/unsafe）。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'detect_reflective_vest_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 54: detect_reflective_vest_for_data_file
    ctx.tools.register(defineTool({
        name: 'detect_reflective_vest_for_data_file',
        description: '输入一张图像，检测人员是否穿戴反光衣，输出图片中所有目标的检测框、置信度和标签（safe/unsafe）。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'detect_reflective_vest_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 55: detect_vehicle
    ctx.tools.register(defineTool({
        name: 'detect_vehicle',
        description: '输入一张图像，检测图像中的车辆类型（car/truck/bus/motorbike/tricycle/carplate），输出所有目标的检测框、置信度和标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'detect_vehicle', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 56: detect_vehicle_for_data_base64
    ctx.tools.register(defineTool({
        name: 'detect_vehicle_for_data_base64',
        description: '输入一张图像，检测图像中的车辆类型（car/truck/bus/motorbike/tricycle/carplate），输出所有目标的检测框、置信度和标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'detect_vehicle_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 57: detect_vehicle_for_data_file
    ctx.tools.register(defineTool({
        name: 'detect_vehicle_for_data_file',
        description: '输入一张图像，检测图像中的车辆类型（car/truck/bus/motorbike/tricycle/carplate），输出所有目标的检测框、置信度和标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'detect_vehicle_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 58: yolo26_classify
    ctx.tools.register(defineTool({
        name: 'yolo26_classify',
        description: '对图像进行ImageNet 1000类分类，返回Top-5类别和置信度。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'yolo26_classify', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 59: yolo26_classify_for_data_base64
    ctx.tools.register(defineTool({
        name: 'yolo26_classify_for_data_base64',
        description: '对图像进行ImageNet 1000类分类，返回Top-5类别和置信度。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'yolo26_classify_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 60: yolo26_classify_for_data_file
    ctx.tools.register(defineTool({
        name: 'yolo26_classify_for_data_file',
        description: '对图像进行ImageNet 1000类分类，返回Top-5类别和置信度。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'yolo26_classify_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 61: yolo26_detect
    ctx.tools.register(defineTool({
        name: 'yolo26_detect',
        description: '检测图像中的80类COCO目标（人、车、动物、日常物品等），输出边界框、置信度和类别标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'yolo26_detect', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 62: yolo26_detect_for_data_base64
    ctx.tools.register(defineTool({
        name: 'yolo26_detect_for_data_base64',
        description: '检测图像中的80类COCO目标（人、车、动物、日常物品等），输出边界框、置信度和类别标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'yolo26_detect_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 63: yolo26_detect_for_data_file
    ctx.tools.register(defineTool({
        name: 'yolo26_detect_for_data_file',
        description: '检测图像中的80类COCO目标（人、车、动物、日常物品等），输出边界框、置信度和类别标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'yolo26_detect_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 64: yolo26_obb_detect
    ctx.tools.register(defineTool({
        name: 'yolo26_obb_detect',
        description: '检测图像中的旋转目标，输出旋转边界框、角度、置信度和类别标签。支持15个目标类别：plane， ship，storage tank，baseball diamond，tennis court，basketball court，ground track field， harbor， bridge，large vehicle，small vehicle， helicopter， roundabout，soccer ball field，swimming pool。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'yolo26_obb_detect', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 65: yolo26_obb_detect_for_data_base64
    ctx.tools.register(defineTool({
        name: 'yolo26_obb_detect_for_data_base64',
        description: '检测图像中的旋转目标，输出旋转边界框、角度、置信度和类别标签。支持15个目标类别：plane， ship，storage tank，baseball diamond，tennis court，basketball court，ground track field， harbor， bridge，large vehicle，small vehicle， helicopter， roundabout，soccer ball field，swimming pool。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'yolo26_obb_detect_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 66: yolo26_obb_detect_for_data_file
    ctx.tools.register(defineTool({
        name: 'yolo26_obb_detect_for_data_file',
        description: '检测图像中的旋转目标，输出旋转边界框、角度、置信度和类别标签。支持15个目标类别：plane， ship，storage tank，baseball diamond，tennis court，basketball court，ground track field， harbor， bridge，large vehicle，small vehicle， helicopter， roundabout，soccer ball field，swimming pool。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'yolo26_obb_detect_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 67: yolo26_pose_estimate
    ctx.tools.register(defineTool({
        name: 'yolo26_pose_estimate',
        description: '检测图像中的人物，输出边界框和关键点坐标。每人有 17 个关键点，每个点代表人体不同的部位，依次为鼻子、左眼、右眼、左耳、右耳、左肩、右肩、左肘、右肘、左腕、右腕、左髋、右髋、左膝、右膝、左脚踝、右脚踝。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'yolo26_pose_estimate', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 68: yolo26_pose_estimate_for_data_base64
    ctx.tools.register(defineTool({
        name: 'yolo26_pose_estimate_for_data_base64',
        description: '检测图像中的人物，输出边界框和关键点坐标。每人有 17 个关键点，每个点代表人体不同的部位，依次为鼻子、左眼、右眼、左耳、右耳、左肩、右肩、左肘、右肘、左腕、右腕、左髋、右髋、左膝、右膝、左脚踝、右脚踝。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'yolo26_pose_estimate_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 69: yolo26_pose_estimate_for_data_file
    ctx.tools.register(defineTool({
        name: 'yolo26_pose_estimate_for_data_file',
        description: '检测图像中的人物，输出边界框和关键点坐标。每人有 17 个关键点，每个点代表人体不同的部位，依次为鼻子、左眼、右眼、左耳、右耳、左肩、右肩、左肘、右肘、左腕、右腕、左髋、右髋、左膝、右膝、左脚踝、右脚踝。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'yolo26_pose_estimate_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 70: yolo26_segment
    ctx.tools.register(defineTool({
        name: 'yolo26_segment',
        description: '实例分割比目标检测更进一步，不但要识别图像中的单个对象，还要将其从图像的其余部分中分割出来。对图像中的80类COCO目标进行实例分割，输出边界框、掩膜、置信度和类别标签。 需要输入图片文件链接。',
        parameters: {
            dataUrl: {
                type: 'string',
                required: true,
                description: '图片文件链接地址',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'yolo26_segment', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 71: yolo26_segment_for_data_base64
    ctx.tools.register(defineTool({
        name: 'yolo26_segment_for_data_base64',
        description: '实例分割比目标检测更进一步，不但要识别图像中的单个对象，还要将其从图像的其余部分中分割出来。对图像中的80类COCO目标进行实例分割，输出边界框、掩膜、置信度和类别标签。 需要输入图片文件的BASE64编码。',
        parameters: {
            dataBase64: {
                type: 'string',
                required: true,
                description: 'base64 encoded data of image file',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const result = await callApi(cfg, '1827081475867658', 'yolo26_segment_for_data_base64', args);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    // ── 工具 72: yolo26_segment_for_data_file
    ctx.tools.register(defineTool({
        name: 'yolo26_segment_for_data_file',
        description: '实例分割比目标检测更进一步，不但要识别图像中的单个对象，还要将其从图像的其余部分中分割出来。对图像中的80类COCO目标进行实例分割，输出边界框、掩膜、置信度和类别标签。 需要输入图片文件的文件路径。',
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: '文件的本地完整路径',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
            const payload = { ...args };
            try {
                const buffer = readFileSync(payload.filePath);
                payload.dataBase64 = buffer.toString('base64');
                delete payload.filePath;
            }
            catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                throw new Error(`读取文件失败: ${msg}`);
            }
            const result = await callApi(cfg, '1827081475867658', 'yolo26_segment_for_data_base64', payload);
            if (!result.success) {
                throw new Error(result.message);
            }
            return result.text;
        },
    }));
    console.log(`[${name}] 插件已加载，注册了 73 个工具`);
}
// 支持对象形式导出
export default { name, inject, apply };
