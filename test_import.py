import os, sys
print('cwd', os.getcwd())
import app
print('app file', getattr(app, '__file__', None))
import app.main
print('has app?', hasattr(app.main, 'app'))

