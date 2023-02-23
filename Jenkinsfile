pipeline {
    stages {
        stage('checkout') {
            steps {
                checkout scm
            }
        }
        stage('Remove network and existing containers') {
            steps {
                sh 'docker compose down'
            }
        }
        stage('Rebuild and recreate services') {
            steps {
                sh 'docker compose up -d --no-deps --build'
            }
        }
    }
}
