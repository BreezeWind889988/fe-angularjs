// 联系页面控制器
app.controller('ContactController', function($scope) {
    $scope.title = '联系我们';
    $scope.contact = {
        name: '',
        email: '',
        message: ''
    };

    $scope.submitForm = function() {
        if ($scope.contactForm.$valid) {
            alert('感谢您的留言！\n姓名: ' + $scope.contact.name + 
                  '\n邮箱: ' + $scope.contact.email + 
                  '\n留言: ' + $scope.contact.message);
            // 重置表单
            $scope.contact = {
                name: '',
                email: '',
                message: ''
            };
            $scope.contactForm.$setPristine();
        }
    };
});


