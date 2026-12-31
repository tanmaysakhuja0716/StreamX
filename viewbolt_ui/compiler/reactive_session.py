"""Resolve read-only session keys backed by earlier scalar widgets."""
import ast

from .reactive_flow import Unsupported


class SessionReads(ast.NodeTransformer):
    def __init__(self, modules):
        self.modules = modules
        self.bindings = {}

    def register(self, call, target):
        for option in call.keywords:
            if option.arg == "key" and isinstance(option.value, ast.Constant):
                key = option.value.value
                if isinstance(key, str):
                    self.bindings[key] = target

    def is_session(self, node):
        return (isinstance(node, ast.Attribute) and node.attr == "session_state"
                and isinstance(node.value, ast.Name) and node.value.id in self.modules)

    def resolve(self, node, key):
        if not isinstance(node.ctx, ast.Load):
            raise Unsupported("session writes need full rerun")
        if not isinstance(key, str) or key not in self.bindings:
            raise Unsupported("session read requires an earlier keyed widget")
        return ast.copy_location(ast.Name(id=self.bindings[key], ctx=ast.Load()), node)

    def visit_Attribute(self, node):
        if self.is_session(node.value):
            return self.resolve(node, node.attr)
        return self.generic_visit(node)

    def visit_Subscript(self, node):
        if self.is_session(node.value):
            if not isinstance(node.slice, ast.Constant):
                raise Unsupported("dynamic session key")
            return self.resolve(node, node.slice.value)
        return self.generic_visit(node)
