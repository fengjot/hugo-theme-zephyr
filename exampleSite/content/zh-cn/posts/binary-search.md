+++
title = "二分查找的边界：从直觉到循环不变式"
date = 2024-07-09
description = "二分查找真正的难点不是折半，而是边界。用循环不变式把 left/right 和 < / <= 一次定死。"
tags = ["算法", "二分查找"]
categories = ["技术"]
collection = "algorithms-visual"
+++

二分查找的思路一句话就能说完：有序数组里每次砍掉一半。可真正写出来，十个人有九个栽在边界上——`right` 该取 `n` 还是 `n-1`？循环用 `<` 还是 `<=`？

与其背模板，不如先立一条**循环不变式**，让边界自己长出来。

## 先定搜索区间

选定「左闭右开」`[left, right)`：`left` 指向待查的第一个元素，`right` 指向待查最后一个的**下一位**。区间一旦定死，其余全部随之确定：

```python
def lower_bound(a, target):
    left, right = 0, len(a)          # [left, right) 初始覆盖整个数组
    while left < right:              # 区间非空才继续；left == right 时结束
        mid = (left + right) // 2
        if a[mid] < target:
            left = mid + 1           # mid 已排除，右边界不含它
        else:
            right = mid              # mid 可能是答案，保留在区间内
    return left                      # 第一个 >= target 的下标
```

## 边界为什么是这样

不变式是「答案始终落在 `[left, right)` 内」。每一步都要维持它：

- `a[mid] < target`：`mid` 及其左侧都太小，答案在右侧，`left = mid + 1`。
- `a[mid] >= target`：`mid` 可能就是答案，不能丢，`right = mid`（右开，正好保留 `mid`）。
- 终止时 `left == right`，区间收缩到一个点，那就是答案。

> 先把区间开闭定死，`<` 还是 `<=`、`mid` 还是 `mid±1`，全都不用猜。

## 三种写法对照

| 区间 | 初始 right | 循环条件 | 收缩 |
|---|---|---|---|
| 左闭右开 `[l, r)` | `n` | `l < r` | `r = mid` |
| 左闭右闭 `[l, r]` | `n-1` | `l <= r` | `r = mid-1` |
| 左开右开 `(l, r)` | `n` | `r - l > 1` | `r = mid` |

三者都对，混用才错。认准一种、写到底。

## 小结

二分查找的难点从不是折半，而是边界。把「搜索区间」当成契约先写下来，用循环不变式约束每一次收缩，`off-by-one` 就再没有藏身之处。
