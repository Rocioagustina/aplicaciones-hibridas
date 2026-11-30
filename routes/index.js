import userRouter from './userRouter.js'
import conciertoRouter from './conciertoRouter.js'
import bandaRouter from './bandaRouter.js'

const routerAPI = (app) => {
    app.use('/users', userRouter);
    app.use('/conciertos', conciertoRouter);
    app.use('/bandas', bandaRouter)
}

export default routerAPI;