import sys, builtins, io, json, traceback, os, ast
_code = __user_code
# Oddzielny katalog roboczy w wirtualnym MEMFS
os.makedirs('/workspace', exist_ok=True)
os.chdir('/workspace')
for _filename in os.listdir('.'):
    if os.path.isfile(_filename):
        os.unlink(_filename)
for _name, _content in json.loads(__input_files_json).items():
    if '/' not in _name and '\\' not in _name and _name not in ('.','..'):
        with open(_name, 'w', encoding='utf-8') as _f:
            _f.write(_content)

_inputs = iter(__user_input)
_events = []
_output = io.StringIO()
_stdout = io.StringIO()
_oldout, _olderr, _oldin, _oldinput = sys.stdout, sys.stderr, sys.stdin, builtins.input

class _StandardOutput:
    def write(self, text):
        _output.write(text)
        return _stdout.write(text)
    def flush(self):
        pass

sys.stdout = _StandardOutput()
sys.stderr = _output
class _WaitForInput(Exception):
    def __init__(self, prompt): self.prompt = str(prompt)
def _input(prompt=''):
    _output.write(str(prompt))
    try: answer = next(_inputs)
    except StopIteration: raise _WaitForInput(prompt)
    _output.write(answer + "\n")
    return answer
builtins.input = _input

class _StandardInput(io.TextIOBase):
    def readline(self, size=-1):
        return (_input() + "\n")[:size] if size >= 0 else _input() + "\n"

sys.stdin = _StandardInput()

def _safe(value):
    try:
        s = repr(value)
        return s[:500] + ('…' if len(s)>500 else '')
    except Exception: return '<nie można wyświetlić>'
def _tree(value, depth=0, seen=None):
    if seen is None: seen = set()
    if depth >= 3: return {'kind':'leaf','value':_safe(value)}
    if isinstance(value, (list, tuple, dict, set)):
        if id(value) in seen: return {'kind':'leaf','value':'<referencja cykliczna>'}
        seen = seen | {id(value)}
        if isinstance(value, dict):
            items = list(value.items())[:35]
            children = [{'label':_safe(k), 'node':_tree(v,depth+1,seen)} for k,v in items]
        else:
            items = list(value)[:35]
            children = [{'label':str(i) if not isinstance(value,set) else 'element '+str(i), 'node':_tree(v,depth+1,seen)} for i,v in enumerate(items)]
        if len(value)>35: children.append({'label':'…','node':{'kind':'leaf','value':'Pozostałe elementy pominięte'}})
        return {'kind':'group','value':_safe(value),'children':children}
    return {'kind':'leaf','value':_safe(value)}
_pending_frames = {}
_reads = {}
try:
    for _node in ast.walk(ast.parse(_code)):
        if isinstance(_node, ast.Name) and isinstance(_node.ctx, ast.Load):
            _reads.setdefault(_node.lineno, set()).add(_node.id)
        if isinstance(_node, ast.AugAssign) and isinstance(_node.target, ast.Name):
            _reads.setdefault(_node.lineno, set()).add(_node.target.id)
except SyntaxError:
    pass
def _snapshot(frame):
    return {str(k): {'type':type(v).__name__, 'value':_safe(v), 'tree':_tree(v)} for k,v in frame.f_locals.items() if not k.startswith('__')}
def _trace(frame, event, arg):
    if frame.f_code.co_filename != '<uczen>': return None
    if event in ('line','return','exception'):
        vals = _snapshot(frame)
        previous = _pending_frames.pop(id(frame), None)
        if previous is not None and event != 'exception':
            previous['after'] = vals
        if event == 'line':
            if len(_events) >= 3000: raise RuntimeError('Przekroczono limit 3000 kroków')
            reads = sorted(_reads.get(frame.f_lineno, set()))
            readvals = {k:vals[k] for k in reads if k in vals}
            for k in reads:
                if k not in readvals and k in frame.f_globals:
                    v = frame.f_globals[k]
                    readvals[k] = {'type':type(v).__name__, 'value':_safe(v)}
            entry = {'line':frame.f_lineno,'kind':'line','scope':frame.f_code.co_name,'vars':vals,'reads':readvals,'out':_output.getvalue()[-12000:]}
            _events.append(entry)
            _pending_frames[id(frame)] = entry
    return _trace
_pending_prompt = None
_error = None
_line = None
try:
    sys.settrace(_trace)
    exec(compile(_code,'<uczen>','exec'),{'__name__':'__main__'})
except _WaitForInput as _wait:
    sys.settrace(None)
    _pending_prompt = _wait.prompt
except BaseException as _exc:
    sys.settrace(None)
    _error = type(_exc).__name__ + ": " + str(_exc)
    _line = getattr(_exc, 'lineno', None) if isinstance(_exc, SyntaxError) else None
    if _line is None:
        for _frame in traceback.extract_tb(_exc.__traceback__):
            if _frame.filename == '<uczen>':
                _line = _frame.lineno
    _message = _exc.msg if isinstance(_exc, SyntaxError) else str(_exc)
    _error = (f'Linia {_line}: ' if _line is not None else '') + type(_exc).__name__ + ': ' + _message
    print(_error, file=sys.stderr)
finally:
    sys.settrace(None)
    sys.stdout, sys.stderr, sys.stdin, builtins.input = _oldout, _olderr, _oldin, _oldinput
_files = {}
for _filename in os.listdir('.'):
    if os.path.isfile(_filename):
        try:
            with open(_filename, encoding='utf-8') as _f:
                _files[_filename] = _f.read(50000)
        except UnicodeError:
            _files[_filename] = '[plik binarny]'
_result = {'events':_events,'output':_output.getvalue()[-12000:],'stdout':_stdout.getvalue()[-12000:],'files':_files,'pending_prompt':_pending_prompt,'error':_error,'error_line':_line}
