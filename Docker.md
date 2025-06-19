## docker 安装及设置

```bash
#安装 CentOS已经将Docker软件包放在了Extras软件源中，直接利用即可
yum install docker-io -y
#查看docker的版本 version
docker -v
#开启Docker服务
systemctl start docker.service
#开机启动Docker服务
systemctl enable docker.service
#查看Docker服务启动状态
systemctl status docker.service
#重启Docker服务
systemctl restart docker.service
```

## docker 镜像文件和容器命令

```bash
#查看所有镜像
docker images
#删除一个imageid的镜像
docker rmi [IMAE_ID]
#删除所有镜像
sudo docker rmi $(docker images -q)
#查看所有容器运行状态
docker ps -a
docker container ls -all
#删除一个containerid的容器(实例)
docker rm 6f0c67de4b72
#删除所有容器
docker rm $(sudo docker ps -a -q)
容器日志
#查看指定时间后的日志，只显示最后100行：
docker logs -f -t --since="2019-06-08" --tail=100 CONTAINER_ID
#查看某时间之后的日志：
docker logs -t --since="2019-06-08" CONTAINER_ID
#查看某时间段日志：
docker logs -t --since="2019-06-08" --until "2019-06-09" CONTAINER_ID
#查看最近30分钟的日志:
docker logs --since 30m CONTAINER_ID
# 设置启动策略, docker 容器自动启动（在容器退出或断电开机后，docker可以通过在容器创建时的 --restart 来指定重启策略）
#--restart 参数：
# no，不自动重启容器. (默认值)
# on-failure， 容器发生error而退出(容器退出状态不为0)重启容器,可以指定重启的最大次数，如：on-failure:10
# unless-stopped， 在容器已经stop掉或Docker stoped/restarted的时候才重启容器，手动stop的不算
# always， 在容器已经stop掉或Docker stoped/restarted的时候才重启容器
docker run --restart always -it -p {本机端口}:{容器端口} {镜像名称}
#如果容器已经被创建，但处于停止状态，重新启动：
docker start {容器ID}
#如果容器已经被创建，我们想要修改容器的重启策略
docker update --restart always {容器ID}
```

## 手动启动 Nginx Steps

docker 镜像加速：`docker.1ms.run/`。

1. `docker pull centos:latest`
2. `docker images`
3. 启动并进入容器：`docker run -p 3000:80 --name travel-webapp -i -t docker.1ms.run/centos:7 /bin/bash`
4. 下载 Nginx：`rpm -ivh http://nginx.org/packages/centos/7/noarch/RPMS/nginx-release-centos-7-0.el7.ngx.noarch.rpm`
5. 安装 Nginx`yum install -y nginx`
6. 替换 CentOS 基础源：否则 nginx 安装失败
   ```bash
   cd /etc/yum.repos.d/
   mv CentOS-Base.repo CentOS-Base.repo.bak
   curl -O http://mirrors.aliyun.com/repo/Centos-7.repo
   mv Centos-7.repo CentOS-Base.repo
   yum clean all && yum makecache
   ```
7. 启动 Nginx：`nginx`

## 编写.Dockerfile

参考 Dockerfile 文件，分阶段编译。

## 构建镜像

1. 默认使用当前目录下的 Dockerfile:`docker build -t react-travel-webapp:version .`
2. 使用指定目录下的 Dockerfile:`docker build -t react-travel-webapp:version -f /path/to/Dockerfile .`

## 运行容器

`docker run -p 3000:80 --name react-travel-webapp -d react-travel-webapp`

## 查看正在运行的容器

`docker ps`/`docker container ls`

## 停止容器

`docker stop react-travel-webapp`/`docker stop containerId`

## 拉取镜像

1. 指定镜像源`docker pull ubuntu --registry-mirror=https://registry.dockermirror.com`
2. 直接使用 Registry：`docker pull registry.dockermirror.com/ubuntu`

## 上阿里云

用到的是 ECS 服务和容器镜像服务。

1. 先创建 ecs 实例 8G 运行 centos7，安装 docker 并启动。
2. 开通启用容器镜像服务，找到镜像加速器，按教程配置好并重启 docker。
3. 然后在本地创建镜像 docker build，并检查一下。
4. 在阿里云容器镜像服务中创建镜像仓库并登录`docker login --username=zzz registry.cn-hangzhou.aliyuncs.com`，
5. 然后给本地镜像打一个 tag，`docker tag [imageId/imageName:tag] registry.cn-hangzhou.aliyuncs.com/xxx/xxx:version`
6. 把本地镜像推送到阿里云镜像仓库。`docker push registry.cn-hangzhou.aliyuncs.com/xxx/xxx:version`
7. 回到阿里云镜像仓库查看镜像。
8. 最后进入 ECS 服务器，按之前本地的步骤创建并启动容器。只不过镜像不是在本地构建的了，而是拉取的阿里云镜像仓库中的镜像。
9. 要配置 ecs 示例的安全组，开放 80（或指定） 端口，才能访问 nginx。

```bash
yum update
yum install epel-release -y
yum clean all
yum list
```

```bash

```

```bash

```

```bash

```

```bash

```
