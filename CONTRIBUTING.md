# Contributing to Fake News Detection System

Thank you for your interest in contributing to the Fake News Detection System! We welcome contributions from the community to help improve this project and fight misinformation.

## How to Contribute

### 1. Fork the Repository

Start by forking this repository to your GitHub account.

### 2. Clone Your Fork

```bash
git clone https://github.com/your-username/fake-news-detection.git
cd fake-news-detection
```

### 3. Create a Feature Branch

Create a new branch for your feature or bug fix:

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b bugfix/issue-description
```

### 4. Set Up Development Environment

Follow the setup instructions in the [README.md](README.md) to get the project running locally.

### 5. Make Your Changes

- Write clear, concise commit messages
- Follow the existing code style and conventions
- Add tests for new features
- Update documentation as needed

### 6. Test Your Changes

Ensure all tests pass and the application works correctly:

```bash
# Run backend tests (if any)
cd backend
python -m pytest

# Run frontend tests (if any)
cd ../frontend
npm test

# Manual testing: Run the application and verify functionality
python run_app.py
```

### 7. Commit Your Changes

```bash
git add .
git commit -m "Add: Brief description of your changes"
```

### 8. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 9. Create a Pull Request

Go to the original repository and create a pull request from your feature branch.

## Development Guidelines

### Code Style

- **Python**: Follow PEP 8 guidelines
- **JavaScript/React**: Use ESLint configuration (if available)
- **Documentation**: Write clear, concise comments and docstrings

### Commit Messages

Use conventional commit format:

- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation updates
- `style:` for code style changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

### Testing

- Test your changes thoroughly
- Include unit tests for new functionality
- Verify that existing functionality still works

### Documentation

- Update README.md if you add new features
- Add docstrings to new Python functions
- Update API documentation for backend changes

## Areas for Contribution

### High Priority
- [ ] Improve model accuracy
- [ ] Add support for multiple languages
- [ ] Implement user feedback system
- [ ] Add batch processing capabilities

### Medium Priority
- [ ] Create browser extension
- [ ] Add mobile app support
- [ ] Implement advanced analytics
- [ ] Add user authentication

### Low Priority
- [ ] Add more UI themes
- [ ] Create video tutorial
- [ ] Add integration tests
- [ ] Performance optimizations

## Reporting Issues

If you find a bug or have a feature request:

1. Check existing issues to avoid duplicates
2. Use issue templates when available
3. Provide detailed information:
   - Steps to reproduce
   - Expected vs. actual behavior
   - Environment details (OS, Python/Node versions)
   - Screenshots if applicable

## Code of Conduct

Please be respectful and constructive in all interactions. We aim to foster an inclusive and welcoming community.

## Questions?

If you have questions about contributing, feel free to:
- Open a discussion in the GitHub Discussions tab
- Ask in the issues section
- Contact the maintainers

Thank you for helping make this project better! 🎯
