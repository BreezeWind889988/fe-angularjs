// 首页控制器
app.controller('HomeController', function($scope) {
    $scope.title = '欢迎来到首页';
    $scope.message = '这是一个使用 AngularJS 构建的单页应用示例。';
    $scope.features = [
        '使用 AngularJS 1.8.3',
        '单页应用 (SPA) 架构',
        '路由导航',
        '响应式设计'
    ];
});


