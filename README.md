<p align="center">
  <img src="public/logos/lentera-wordmark-tagline-white.svg" alt="Lentera" width="300">
</p>

## Team Workflow & Git Guidelines

This repository follows a collaborative branch-and-PR workflow for the development team.

### Branching Strategy
- **`main`**: Production-ready, stable code. Do not push directly to `main`.
- **`develop`**: Integration and active development branch.
- **Feature Branches**: All new work must be developed in dedicated feature branches branched from `develop` (or `main`).

#### Branch Naming Conventions
- `feat/<feature-name>`: New feature (e.g., `feat/auth-service`, `feat/dashboard-ui`)
- `fix/<bug-name>`: Bug fix (e.g., `fix/login-validation`)
- `chore/<task-name>`: Maintenance, setup, or dependency updates (e.g., `chore/setup-eslint`)
- `refactor/<module>`: Code refactoring without behavioral change

### Contribution Workflow
1. **Pull latest changes**:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. **Create your feature branch**:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat: descriptive commit message"
   ```
4. **Push your branch to GitHub**:
   ```bash
   git push -u origin feat/your-feature-name
   ```
5. **Open a Pull Request (PR)** on GitHub targeting `develop`. Request review from team members before merging.
