import sys, os, json
project_root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
if project_root not in sys.path:
    sys.path.insert(0, project_root)
# write sys.path snapshot for debugging
with open(os.path.abspath(os.path.join(project_root, 'sys_path_snapshot.json')), 'w') as f:
    json.dump(sys.path, f, indent=2)
