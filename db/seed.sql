insert into tickets (title, detail, priority, status, assignee) values
  ('登录页在 Safari 下样式错位', '按钮换行', 'high',   'open',       'Ada'),
  ('导出报表超过 1 万行时超时', '需要异步导出', 'high', 'processing', 'Linus'),
  ('订单列表分页参数越界返回 500', '', 'normal', 'open', null),
  ('修改绑定的手机号后收不到验证码', '', 'high', 'closed', 'Grace'),
  ('首页图片懒加载偶发不触发', '', 'low', 'open', 'Ada'),
  ('支付回调重复通知导致重复入账', '需幂等', 'high', 'processing', 'Linus'),
  ('后台菜单权限保存后需重新登录', '', 'normal', 'closed', 'Grace'),
  ('搜索框连续输入触发过多请求', '可加防抖', 'normal', 'open', null),
  ('夜间模式文字对比度不足', '', 'low', 'closed', 'Ada'),
  ('批量删除只删掉了第一条', '', 'high', 'open', 'Linus'),
  ('新建客户表单缺少必填校验', '', 'normal', 'processing', null),
  ('报表时间范围跨时区偏差一天', '', 'high', 'closed', 'Grace');
