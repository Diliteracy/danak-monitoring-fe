#!/usr/bin/env groovy

node {
    stage('checkout') {
        checkout scm
    }

    stage('remove node_modules') {
        sh "rm -rf ./node_modules"
    }
    stage('yarn') {
        sh "yarn"
        sh "yarn build"
    }
    stage('yarn start') {
        sh "yarn start &!"
    }
}
