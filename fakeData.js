// 全局假数据
window.FRIDGE_DATA = {
  metrics: {
    onlineFridges: 20,
    todaysUsage: 128,
    monthlyRevenue: 5280,
    pendingRepairs: 3
  },
  fridges: [
    { id: 'F-1001', location: '一号楼A区-一层走廊', status: '运行中', temperature: 3.8 },
    { id: 'F-1002', location: '图书馆-北门入口', status: '运行中', temperature: 4.2 },
    { id: 'F-1003', location: '食堂-二层窗口旁', status: '故障中', temperature: 9.5 },
    { id: 'F-1004', location: '创新创业中心-大厅', status: '运行中', temperature: 3.5 },
    { id: 'F-1005', location: '体育馆-东侧入口', status: '运行中', temperature: 4.1 },
    { id: 'F-1006', location: '综合楼-地下一层', status: '运行中', temperature: 3.9 },
    { id: 'F-1007', location: '宿舍区-三号楼', status: '故障中', temperature: 8.7 },
    { id: 'F-1008', location: '实验楼-二层平台', status: '运行中', temperature: 3.6 },
    { id: 'F-1009', location: '行政楼-大厅', status: '运行中', temperature: 4.0 },
    { id: 'F-1010', location: '操场-看台后', status: '运行中', temperature: 3.7 },
    { id: 'F-1011', location: '宿舍区-一号楼', status: '运行中', temperature: 3.9 },
    { id: 'F-1012', location: '宿舍区-二号楼', status: '运行中', temperature: 3.6 },
    { id: 'F-1013', location: '创新中心-二层展厅', status: '运行中', temperature: 4.0 },
    { id: 'F-1014', location: '体育馆-南门', status: '故障中', temperature: 10.2 },
    { id: 'F-1015', location: '食堂-一层靠窗', status: '运行中', temperature: 3.5 },
    { id: 'F-1016', location: '图书馆-西门入口', status: '运行中', temperature: 4.3 },
    { id: 'F-1017', location: '行政楼-侧门', status: '运行中', temperature: 3.8 },
    { id: 'F-1018', location: '综合楼-一层大厅', status: '运行中', temperature: 3.7 },
    { id: 'F-1019', location: '操场-器材室外', status: '运行中', temperature: 4.1 },
    { id: 'F-1020', location: '教学楼-东侧入口', status: '故障中', temperature: 9.2 }
  ],
  fridgeDetails: {
    'F-1001': {
      power: '1.2 kWh/天', coolTemp: '3.8℃', usage: [
        { user: 'Lily', duration: '2h', amount: '￥6.00' },
        { user: 'Tom', duration: '1h', amount: '￥3.00' }
      ]
    },
    'F-1002': {
      power: '1.3 kWh/天', coolTemp: '4.2℃', usage: [
        { user: 'Ray', duration: '3h', amount: '￥9.00' }
      ]
    },
    'F-1003': { power: '—', coolTemp: '—', usage: [] },
    'F-1004': { power: '1.1 kWh/天', coolTemp: '3.5℃', usage: [] },
    'F-1005': { power: '1.2 kWh/天', coolTemp: '4.1℃', usage: [] },
    'F-1006': { power: '1.25 kWh/天', coolTemp: '3.9℃', usage: [] },
    'F-1007': { power: '—', coolTemp: '—', usage: [] },
    'F-1008': { power: '1.15 kWh/天', coolTemp: '3.6℃', usage: [] },
    'F-1009': { power: '1.2 kWh/天', coolTemp: '4.0℃', usage: [] },
    'F-1010': { power: '1.18 kWh/天', coolTemp: '3.7℃', usage: [] },
    'F-1011': { power: '1.22 kWh/天', coolTemp: '3.9℃', usage: [] },
    'F-1012': { power: '1.15 kWh/天', coolTemp: '3.6℃', usage: [] },
    'F-1013': { power: '1.2 kWh/天', coolTemp: '4.0℃', usage: [] },
    'F-1014': { power: '—', coolTemp: '—', usage: [] },
    'F-1015': { power: '1.08 kWh/天', coolTemp: '3.5℃', usage: [] },
    'F-1016': { power: '1.3 kWh/天', coolTemp: '4.3℃', usage: [] },
    'F-1017': { power: '1.2 kWh/天', coolTemp: '3.8℃', usage: [] },
    'F-1018': { power: '1.18 kWh/天', coolTemp: '3.7℃', usage: [] },
    'F-1019': { power: '1.25 kWh/天', coolTemp: '4.1℃', usage: [] },
    'F-1020': { power: '—', coolTemp: '—', usage: [] }
  },
  rentals: [
    { user: 'Alice', duration: '1.5h', amount: '￥4.50' },
    { user: 'Bob', duration: '3h', amount: '￥9.00' },
    { user: 'Carol', duration: '0.8h', amount: '￥2.40' },
    { user: 'David', duration: '2h', amount: '￥6.00' },
    { user: 'Eve', duration: '5h', amount: '￥15.00' },
    { user: 'Frank', duration: '1.2h', amount: '￥3.60' },
    { user: 'Grace', duration: '2.5h', amount: '￥7.50' },
    { user: 'Heidi', duration: '0.6h', amount: '￥1.80' },
    { user: 'Ivan', duration: '4h', amount: '￥12.00' },
    { user: 'Judy', duration: '1h', amount: '￥3.00' },
    { user: 'Ken', duration: '2.8h', amount: '￥8.40' },
    { user: 'Leo', duration: '3.6h', amount: '￥10.80' }
  ],
  repairs: [
    { id: 'R-001', fridgeId: 'F-1003', reason: '压缩机异响', status: '处理中' },
    { id: 'R-002', fridgeId: 'F-1007', reason: '温控失效', status: '待派单' },
    { id: 'R-003', fridgeId: 'F-1002', reason: '门体密封不严', status: '已完成' },
    { id: 'R-004', fridgeId: 'F-1014', reason: '电源模块故障', status: '处理中' },
    { id: 'R-005', fridgeId: 'F-1020', reason: '风扇卡滞', status: '待派单' },
    { id: 'R-006', fridgeId: 'F-1010', reason: '温度波动异常', status: '已完成' }
  ],
  map: {
    center: { lat: 39.9042, lng: 116.4074, zoom: 14 },
    points: [
      { id: 'F-1002', lat: 39.908, lng: 116.405, label: '图书馆 · F-1002' },
      { id: 'F-1005', lat: 39.899, lng: 116.413, label: '食堂 · F-1005' }
    ]
  }
}
