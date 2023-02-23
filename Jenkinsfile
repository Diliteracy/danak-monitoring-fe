#!/usr/bin/env groovy
node {
    stage('checkout') {
        checkout scm
    }
    stage('Remove network and existing containers') {
        sh 'docker compose down'
    }
    stage('Rebuild and recreate services') {
        sh 'docker compose up -d --no-deps --build'
    }

}