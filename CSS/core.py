from flask import Flask,render_template
# 从模块导入类

app = Flask(__name__,static_folder='photo')
# app = Flask(__name__,templates='xxx')
# 可以通过这种方式改名字
# 创建了网址 /show/info 和 函数index的对应关系
# 以后用户在浏览器上访问 /show/info,网站自动执行 index
@app.route('/show/info')
def index():
      # Flask内部会自动打开这个文件夹，并读取内容，将内容给用户返回
      # return '''<h1><span style='color:red;'>看这里！</span></h1>'''
      # 默认：去当前项目目录的templates文件夹中找
      return render_template('1.html')


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000)