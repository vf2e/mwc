import { defineStore } from "pinia";
import { ref } from "vue";
import axios from "axios";
// 1. 引入 Naive UI 的独立 API
import { createDiscreteApi } from "naive-ui";

// 2. 创建独立 UI 实例 (脱离 Vue 树使用)
const { message: naiveMessage, dialog: naiveDialog } = createDiscreteApi([
  "message",
  "dialog",
]);

// 请修改为你的实际后端地址
const API_BASE_URL = "http://localhost:8099/mri-workstation";
localStorage.setItem("apiUrl", API_BASE_URL);
const regex = /(?<=\/\/)[^\/]+/;
const match = API_BASE_URL.match(regex);
if (match) {
  const pureIp = match[0];
  localStorage.setItem("apiUrl", pureIp);
}

interface LogItem {
  time: string;
  msg: string;
  color: string;
}

interface ModelOption {
  label: string;
  value: string;
}

export const useAppStore = defineStore("app", () => {
  // ===========================
  // 1. 状态定义 (State)
  // ===========================

  // UI 状态
  const loading = ref(false);
  const logs = ref<LogItem[]>([]);

  // 软件配置相关
  const model = ref<string | null>(null); // 当前选中的型号
  const modelOptions = ref<ModelOption[]>([]); // 下拉框列表

  // 权限/续费码相关
  const currentId = ref("未录入");
  const availDays = ref("0");
  const renewDeviceId = ref("");
  const validDays = ref(30);
  const renewCode = ref("");

  // ===========================
  // 2. 辅助动作 (Actions)
  // ===========================

  // 添加日志到界面控制台
  const addLog = (
    msg: string,
    type: "info" | "success" | "warning" | "error" = "info"
  ) => {
    const time = new Date().toLocaleTimeString();
    let color = "text-gray-400";
    if (type === "success") color = "text-green-500";
    if (type === "warning") color = "text-yellow-500";
    if (type === "error") color = "text-red-500";
    if (type === "info") color = "text-blue-400";

    logs.value.push({ time, msg, color });
  };

  // ===========================
  // 3. 核心业务逻辑
  // ===========================

  const fetchModelList = async () => {
    loading.value = true;
    addLog("正在连接服务器获取配置列表...", "info");
    modelOptions.value = [
      { label: "aim", value: "aim" },
      { label: "aimQ Nexus", value: "aimQ Nexus" },
    ];
    try {
      const response = await axios.post<{
        data: Array<{ configName: string; configValue?: string }>;
      }>(`${API_BASE_URL}/config-action/search-config`, null, {
        timeout: 5000,
      });

      const configMap = response.data.data.reduce((map, item) => {
        map[item.configName] = item.configValue;
        return map;
      }, {} as Record<string, string | undefined>);

      const { serialNumber, softwareType } = configMap;
      const licensesData = await axios.post<{
        data: Array<{ configName: string; configValue?: string }>;
      }>(
        `${API_BASE_URL}/licenses-action/get`,
        {
          name: "serialNumber",
          value: serialNumber,
        },
        {
          timeout: 5000,
        }
      );
      console.log("剩余可用天数", licensesData);
      model.value = softwareType || null;
      currentId.value = serialNumber || "未录入";
      addLog(
        `列表加载成功，当前软件型号为${softwareType || "未获取"}`,
        softwareType ? "success" : "warning"
      );
    } catch (e: any) {
      const errorMessage = e.response
        ? `HTTP 错误: ${e.response.status}`
        : e.message || e;
      addLog(`获取列表失败: ${errorMessage}`, "error");
      naiveMessage.error(`获取列表失败: ${errorMessage}`);
      addLog("无法连接服务器，已加载本地演示数据", "warning");
      model.value = "aim";
    } finally {
      loading.value = false;
    }
  };

  // 设置软件类型
  const saveConfig = async () => {
    if (!model.value) {
      naiveMessage.warning("请先选择型号");
      return;
    }

    loading.value = true;
    addLog(`正在更新配置: ${model.value}`, "info");

    try {
      const payload: any = {
        name: "softwareType",
        value: model.value,
      };

      // if (currentId.value && currentId.value !== "未录入") {
      //   payload.serialNumber = currentId.value;
      // }

      console.log("发送配置更新请求:", payload);

      const response = await axios.post<{
        code: number;
        msg: string;
        data?: any;
      }>(`${API_BASE_URL}/config-action/update-config`, payload, {
        timeout: 10000,
      });

      console.log("配置更新响应:", response.data);

      const result = response.data;

      if (result.code === 200) {
        addLog(`配置更新成功: ${model.value}`, "success");
        naiveMessage.success("配置同步成功");

        naiveDialog.success({
          title: "同步成功",
          content: "设备配置已成功同步到云端服务器！",
          positiveText: "确认",
        });
      } else {
        addLog(`服务器返回错误: ${result.msg}`, "error");
        naiveMessage.error(`同步失败: ${result.msg}`);
      }
    } catch (e: any) {
      console.error("配置更新失败:", e);

      const errorMessage = e.response?.data?.msg
        ? e.response.data.msg
        : e.response
        ? `HTTP ${e.response.status} ${e.response.statusText}`
        : e.message || "网络连接错误";

      addLog(`配置更新失败: ${errorMessage}`, "error");

      naiveDialog.error({
        title: "同步失败",
        content: `无法连接到服务器: ${errorMessage}`,
        positiveText: "重试",
        negativeText: "取消",
        onPositiveClick: () => {
          saveConfig();
        },
      });
    } finally {
      loading.value = false;
    }
  };

  const enterCode = async (deviceId: string) => {
    if (!deviceId.trim()) {
      naiveMessage.warning("请输入设备码");
      return false;
    }

    loading.value = true;
    addLog(`正在录入设备码: ${deviceId}`, "info");

    try {
      const payload = {
        name: "serialNumber", // 传入后端是 serialNumber
        value: deviceId.trim(),
      };

      console.log("发送设备码录入请求:", payload);

      const response = await axios.post<{
        code: number;
        msg: string;
        data?: any;
      }>(`${API_BASE_URL}/config-action/update-config`, payload, {
        timeout: 10000,
      });

      console.log("设备码录入响应:", response.data);

      const result = response.data;

      if (result.code === 200) {
        // 更新本地状态
        currentId.value = deviceId.trim();
        renewDeviceId.value = deviceId.trim();

        addLog(`设备码录入成功: ${deviceId}`, "success");
        naiveMessage.success("设备码录入成功");

        return true;
      } else {
        addLog(`设备码录入失败: ${result.msg}`, "error");
        naiveMessage.error(`录入失败: ${result.msg}`);
        return false;
      }
    } catch (e: any) {
      console.error("设备码录入失败:", e);

      const errorMessage = e.response?.data?.msg
        ? e.response.data.msg
        : e.response
        ? `HTTP ${e.response.status} ${e.response.statusText}`
        : e.message || "网络连接错误";

      addLog(`设备码录入失败: ${errorMessage}`, "error");
      naiveMessage.error(`录入失败: ${errorMessage}`);

      return false;
    } finally {
      loading.value = false;
    }
  };

  const generateCode = async () => {
    if (!renewDeviceId.value) {
      naiveMessage.warning("请输入设备码");
      return;
    }

    try {
      loading.value = true;
      addLog(
        `正在为设备 ${renewDeviceId.value} 生成 ${validDays.value} 天续费码...`,
        "info"
      );

      const payload = {
        serialNumber: renewDeviceId.value,
        availableDays: validDays.value,
      };

      const response = await axios.post<{
        code: number;
        msg: string;
        data: string;
      }>(`${API_BASE_URL}/licenses-action/create-code`, payload, {
        timeout: 10000,
      });

      console.log("response.data", response.data);

      if (response.data.code === 200) {
        renewCode.value = response.data.msg || "";
        addLog(`成功生成 ${validDays.value} 天续费码`, "success");
        naiveMessage.success("续费码生成成功");
      } else {
        addLog(`接口返回错误: ${response.data.msg || "未知错误"}`, "error");
        naiveMessage.error(response.data.msg || "生成续费码失败");
      }
    } catch (e: any) {
      const errorMessage = e.response
        ? `服务器错误: ${e.response.data?.msg || e.response.status}`
        : e.message || e;
      addLog(`生成续费码失败: ${errorMessage}`, "error");
      naiveMessage.error(`生成续费码失败: ${errorMessage}`);
      renewCode.value = "";
      addLog(`网络异常，生成续费码失败`, "error");
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    logs,
    model,
    modelOptions,
    currentId,
    availDays,
    renewDeviceId,
    validDays,
    renewCode,
    addLog,
    fetchModelList,
    saveConfig,
    enterCode,
    generateCode,
  };
});
