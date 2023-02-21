#!/usr/bin/env groovy

node {
    stage('checkout') {
        checkout scm
    }
    stage('remove node_modules') {
        sh "rm -rf ./node_modules"
    }
    stage('yarn') {
        sh "npm install"
    }
    stage('delete instance') {
        sh 'pm2 delete danakfront || true'
    }
    stage('start instance') {
        sh 'pm2 start "yarn start" --name danakfront'
    }
}
