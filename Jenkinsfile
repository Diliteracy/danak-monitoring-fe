#!/usr/bin/env groovy

node {
    stage('checkout') {
        checkout scm
    }

    stage('yarn') {
        sh "npm install"
    }
    stage('delete') {
        sh 'pm2 delete danakfront'
    }
    stage('yarn start') {
        sh 'pm2 start "yarn start" --name danakfront'
    }
}
