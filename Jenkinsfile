#!/usr/bin/env groovy

node {
    stage('checkout') {
        checkout scm
    }
    stage('install') {
        npm 'install -g -s --no-progress yarn'
    }
    stage('yarn') {
        yarn ''
    }
    stage('build') {
        yarn 'run build'
    }
    stage('cache') {
        yarn 'cache clean'
    }
}
