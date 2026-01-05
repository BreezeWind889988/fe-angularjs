// 关于页面控制器
app.controller('AboutController', function($scope) {
    $scope.title = '关于我们';
    $scope.description = '这个项目展示了如何使用 AngularJS 创建一个简单的单页应用。';
    $scope.techStack = [
        'AngularJS 1.8.3',
        'AngularJS Route',
        'HTML5',
        'CSS3',
        'JavaScript'
    ];
    $scope.author = '开发者';
});


