#!/usr/bin/env groovy

node {
    stage('checkout') {
        checkout scm
    }
    stage('remove docker container') {
        sh "docker rm -f --volumes jolly_brattain || true"
    }
    stage('build the image') {
        sh "docker build . -t danak_front"
    }
    stage('run the docker') {
        sh "docker run -p 3000:4200 -d danak_front"
    }
}
