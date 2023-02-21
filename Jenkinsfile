#!/usr/bin/env groovy

node {
    stage('checkout') {
        checkout scm
    }

    stage('remove node_modules') {
        sh "rm -rf ./node_modules"
        sh "echo y|npx kill-port 4200"
        sh "fuser -k -n tcp 4200|| true"
    }
    stage('yarn') {
        sh "yarn"
        sh "yarn build"
    }
    stage('yarn start') {
        sh "yarn start &!"
    }
}
