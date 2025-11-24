"use strict";
const common_vendor = require("./common/vendor.js");
const _sfc_main = {
  data() {
    return {
      title: "",
      strings: ""
    };
  },
  onLoad(e) {
    common_vendor.index.__f__("log", "at pages/info/info.vue:19", "接收参数", e);
    this.newsid = e.newsid || "";
    common_vendor.index.request({
      url: `https://unidemo.dcloud.net.cn/api/news/36kr/${this.newsid}`,
      method: "GET",
      success: (res) => {
        common_vendor.index.__f__("log", "at pages/info/info.vue:26", res);
        this.title = res.data.title;
        this.strings = res.data.content;
      },
      fail: (err) => {
        common_vendor.index.__f__("error", "at pages/info/info.vue:31", "请求失败", err);
      }
    });
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.title),
    b: $data.strings
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
exports.MiniProgramPage = MiniProgramPage;
//# sourceMappingURL=../.sourcemap/mp-weixin/info.js.map
