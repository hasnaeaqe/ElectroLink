pipeline {
    agent any

    triggers {
        githubPush()
    }

    tools {
        jdk 'JDK21'
        maven 'Maven'
    }

    environment {
        CI_PROJECT = 'electrolink-ci'
        COMPOSE    = 'docker compose -p electrolink-ci -f docker-compose.yml -f docker-compose.ci.yml'
    }

    stages {
        stage('Build') {
            steps {
                dir('electrolink') {
                    sh 'mvn clean compile'
                }
            }
        }

        stage('Test') {
            steps {
                dir('electrolink') {
                    sh 'mvn test'
                }
            }
        }

        stage('Package') {
            steps {
                dir('electrolink') {
                    sh 'mvn package -DskipTests'
                }
            }
        }

        stage('Archive') {
            steps {
                dir('electrolink') {
                    archiveArtifacts artifacts: 'target/*.jar', fingerprint: true
                }
            }
        }

        // ===== NOUVEAU : lancer l'application pour les tests API =====
        stage('Start app for API tests') {
            steps {
                sh 'cp .env.example .env'
                sh "${COMPOSE} up -d --build db backend"
                sh '''
                    echo "Attente du backend..."
                    for i in $(seq 1 30); do
                        if ${COMPOSE} exec -T backend wget -qO- http://localhost:9090/api/products > /dev/null 2>&1; then
                            echo "Backend prêt"
                            exit 0
                        fi
                        sleep 5
                    done
                    echo "Le backend n'a pas démarré"
                    ${COMPOSE} logs backend
                    exit 1
                '''
            }
        }

        // ===== NOUVEAU : lancer la collection Postman avec Newman =====
        stage('API tests (Newman)') {
            steps {
                catchError(buildResult: 'UNSTABLE', stageResult: 'UNSTABLE') {
                    sh '''
                        docker run --rm \
                          --network ${CI_PROJECT}_default \
                          --user $(id -u):$(id -g) \
                          -v "$WORKSPACE":/etc/newman -w /etc/newman \
                          dannydainton/htmlextra run ElectroLink-API.postman_collection.json \
                          --env-var "baseUrl=http://backend:9090" \
                          -r cli,htmlextra \
                          --reporter-htmlextra-export newman-report.html
                    '''
                }
            }
        }
    }

    post {
        // ===== NOUVEAU : toujours archiver le rapport et nettoyer =====
        always {
            archiveArtifacts artifacts: 'newman-report.html', allowEmptyArchive: true
            sh "${COMPOSE} down -v || true"
        }
        success {
            echo 'Build réussi : tous les tests passent'
        }
        unstable {
            echo 'Build instable : des tests API échouent, voir newman-report.html'
        }
        failure {
            echo 'Build échoué'
        }
    }
}