System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, SystemEvent, systemEvent, Vec3, v3, Animation, _dec, _dec2, _class, _class2, _descriptor, _crd, ccclass, property, PlayerController;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      SystemEvent = _cc.SystemEvent;
      systemEvent = _cc.systemEvent;
      Vec3 = _cc.Vec3;
      v3 = _cc.v3;
      Animation = _cc.Animation;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "94a263AnoJLnb2x5ulVYm/5", "PlayerController", undefined); // 引入 Cocos Creator 中需要用到的模块


      __checkObsolete__(['_decorator', 'Component', 'Node', 'System', 'SystemEvent', 'EventMouse', 'systemEvent', 'Vec3', 'v3', 'Animation']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("PlayerController", PlayerController = (_dec = ccclass('PlayerController'), _dec2 = property({
        type: Animation
      }), _dec(_class = (_class2 = class PlayerController extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "BodyAnim", _descriptor, this);

          // 是否开始跳跃中的标记（update 中根据它来驱动逻辑）
          this._startJump = false;
          // 本次跳跃跨越的“格子数”（步长），比如 1 格或 2 格
          this._jumpStep = 0;
          // 当前已经执行的跳跃时间（累加 deltaTime）
          this._curJumpTime = 0;
          // 整个跳跃动作持续的总时间（单位：秒）
          this._jumpTime = 0.1;
          // 当前水平方向的跳跃速度（单位：格/秒）
          this._curJumpSpeed = 0;
          // 当前角色所在的位置缓存
          this._curPos = v3();
          // 每一帧需要累加到位置上的增量（本例只使用 x 分量）
          this._deltaPos = v3(0, 0, 0);
          // 本次跳跃的目标位置（终点）
          this._targetPos = v3();
          // 是否处于移动（跳跃）过程中，用来避免再次触发跳跃
          this._isMoving = false;
        }

        start() {
          // 监听全局鼠标抬起事件
          // 第三个参数 this 代表回调中的 this 指向当前组件实例
          systemEvent.on(SystemEvent.EventType.MOUSE_UP, this.onMouseUp, this);
        } // 鼠标抬起事件回调


        onMouseUp(event) {
          // 左键：跳 1 格；右键：跳 2 格
          console.log('====', event.getButton());

          if (event.getButton() === 0) {
            this.jumpByStep(1);
          } else if (event.getButton() === 2) {
            this.jumpByStep(2);
          }
        }
        /**
         * 根据步长触发一次跳跃
         * @param step 本次跳跃的格子数（正数代表向 +X 方向移动）
         */


        jumpByStep(step) {
          // 如果当前正在移动，则直接返回，防止在一次跳跃未结束时再次触发
          if (this._isMoving) {
            return;
          } // 标记开始跳跃，由 update 驱动位移


          this._startJump = true; // 记录本次跳跃要跨越的步长

          this._jumpStep = step; // 重置当前跳跃已用时间

          this._curJumpTime = 0; // 根据步长和总时间计算出本次跳跃的水平速度

          this._curJumpSpeed = this._jumpStep / this._jumpTime; // 记录当前角色所在位置

          this.node.getPosition(this._curPos); // 计算本次跳跃的目标位置：在当前 x 坐标基础上加上步长

          Vec3.add(this._targetPos, this._curPos, v3(this._jumpStep, 0, 0));
          console.log(this.BodyAnim);

          if (step === 1) {
            this.BodyAnim.play('oneStep');
          } else if (step === 2) {
            this.BodyAnim.play('twoStep');
          } // 标记为移动中，避免重复触发


          this._isMoving = true;
        } // 每次跳跃完成时调用，做一次性收尾处理（当前只用于重置移动标记）


        onOnceJumpEnd() {
          this._isMoving = false;
        }

        update(deltaTime) {
          // 只有在开始跳跃后才更新位置
          if (this._startJump) {
            // 累加本次帧间隔时间
            this._curJumpTime += deltaTime;
            console.log(this._curPos);

            if (this._curJumpTime > this._jumpTime) {
              // 跳跃时间已结束：直接把位置设置到目标点，避免误差
              this.node.setPosition(this._targetPos);
              this._startJump = false;
              this.onOnceJumpEnd();
            } else {
              // 跳跃尚未结束：按速度做插值移动（简单的线性插值）
              // 1. 获取当前最新位置（防止外部修改）
              this.node.getPosition(this._curPos); // 2. 根据速度计算本帧在 x 方向上的位移增量

              this._deltaPos.x = this._curJumpSpeed * deltaTime; // 3. 把增量累加到当前位置

              Vec3.add(this._curPos, this._curPos, this._deltaPos); // 4. 应用新的位置

              this.node.setPosition(this._curPos);
            }
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "BodyAnim", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=a7152206375e3ae1aaaa58b930a73bdfa7967f85.js.map